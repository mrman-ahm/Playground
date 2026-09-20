import * as THREE from 'three';

export interface VehicleInputs {
  throttle: number; // 0 to 1
  brake: number; // 0 to 1
  steer: number; // -1 (left) to +1 (right)
  handbrake: boolean;
}

export interface VehicleState {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  heading: number; // Radians (yaw around Y)
  speedKmh: number;
  rpm: number;
  gear: number; // -1: R, 0: N, 1-6: Gears
  steerAngle: number;
  slipAngle: number;
  lateralSlip: number;
  isDrifting: boolean;
  brakeHeat: number; // 0 (ambient) to 1 (glowing hot)
  throttle: number;
  brake: number;
  handbrake: boolean;
}

const GEAR_MAX_SPEEDS = [0, 75, 120, 165, 210, 255, 310]; // km/h limits

export class VehiclePhysics {
  private position: THREE.Vector3 = new THREE.Vector3(0, 0, 0);
  private velocity: THREE.Vector3 = new THREE.Vector3(0, 0, 0);
  private heading: number = 0; // Forward is +Z in model space, or aligned with heading
  private steerAngle: number = 0;
  private rpm: number = 950;
  private gear: number = 1;
  private brakeHeat: number = 0;
  private slipAngle: number = 0;
  private isDrifting: boolean = false;

  private currentInputs: VehicleInputs = {
    throttle: 0,
    brake: 0,
    steer: 0,
    handbrake: false,
  };

  // Porsche 992 GT3 R characteristics
  private readonly mass = 1250; // kg
  private readonly enginePower = 380; // kW (~518 hp)
  private readonly dragCoefficient = 0.38;
  private readonly downforceFactor = 0.0035;

  public update(
    arg1: number | VehicleInputs,
    arg2?: VehicleInputs | number,
    surfaceGrip: number = 1.0
  ): void {
    let dt: number;
    let inputs: VehicleInputs;
    if (typeof arg1 === 'number') {
      dt = arg1;
      inputs = (arg2 as VehicleInputs) || { throttle: 0, brake: 0, steer: 0, handbrake: false };
    } else {
      inputs = arg1;
      dt = (arg2 as number) || 0.016;
    }

    this.currentInputs = inputs;
    const clampedDt = Math.min(dt, 0.1);

    // Current forward/lateral speed
    const forwardDir = new THREE.Vector3(Math.sin(this.heading), 0, Math.cos(this.heading));
    const rightDir = new THREE.Vector3(Math.cos(this.heading), 0, -Math.sin(this.heading));

    const forwardSpeed = this.velocity.dot(forwardDir);
    const lateralSpeed = this.velocity.dot(rightDir);
    const totalSpeed = this.velocity.length();
    const speedKmh = totalSpeed * 3.6;

    // 1. Steering Dynamics (Speed-sensitive steering)
    const speedFactor = Math.max(0.18, 1.0 - (speedKmh / 280) * 0.75);
    const targetSteer = inputs.steer * 0.48 * speedFactor;
    this.steerAngle += (targetSteer - this.steerAngle) * Math.min(1.0, clampedDt * 12);

    // 2. Gear & Powertrain Simulation
    if (forwardSpeed < -0.2 && inputs.brake > 0.1 && inputs.throttle === 0) {
      this.gear = -1; // Reverse
    } else {
      // Automatic sequential up/down shift
      if (this.gear === -1 && inputs.throttle > 0.1) {
        this.gear = 1;
      } else {
        if (speedKmh > GEAR_MAX_SPEEDS[this.gear] && this.gear < 6) {
          this.gear++;
        } else if (this.gear > 1 && speedKmh < GEAR_MAX_SPEEDS[this.gear - 1] * 0.82) {
          this.gear--;
        }
      }
    }

    // Engine RPM Calculation
    if (this.gear === -1) {
      this.rpm = 950 + Math.abs(forwardSpeed) * 350 * Math.max(0.5, inputs.throttle);
    } else {
      const prevGearMax = GEAR_MAX_SPEEDS[this.gear - 1] || 0;
      const gearRange = GEAR_MAX_SPEEDS[this.gear] - prevGearMax;
      const gearProgress = Math.max(0, Math.min(1, (speedKmh - prevGearMax) / gearRange));
      this.rpm = 2500 + gearProgress * 6500;
      if (inputs.throttle > 0 && speedKmh < 5) {
        this.rpm = Math.max(this.rpm, 950 + inputs.throttle * 4500);
      }
    }
    this.rpm = Math.max(950, Math.min(9200, this.rpm));

    // 3. Drive Forces
    let driveForce = 0;
    if (inputs.throttle > 0) {
      const gearTorqueMultiplier = [0, 4.2, 2.8, 2.0, 1.5, 1.2, 1.0][Math.max(1, this.gear)] || 1.0;
      const throttleEffect = inputs.throttle * 8200 * gearTorqueMultiplier;
      driveForce = this.gear === -1 ? -throttleEffect * 0.6 : throttleEffect;
    }

    // Braking force
    let brakeForce = 0;
    if (inputs.brake > 0) {
      brakeForce = inputs.brake * 14000;
    }

    // Handbrake force & drift initiation
    if (inputs.handbrake) {
      brakeForce += 12000;
    }

    // 4. Aerodynamic Drag & Downforce
    const aeroDrag = 0.5 * 1.225 * this.dragCoefficient * (forwardSpeed * forwardSpeed) * Math.sign(forwardSpeed);
    const downforce = this.downforceFactor * (forwardSpeed * forwardSpeed);

    // Net forward acceleration
    let netForwardAccel = (driveForce - Math.sign(forwardSpeed) * brakeForce - aeroDrag) / this.mass;

    // Standstill brake to reverse transition
    if (Math.abs(forwardSpeed) < 0.5 && inputs.brake > 0.1 && inputs.throttle === 0) {
      netForwardAccel = -inputs.brake * 6.5;
    }

    // 5. Lateral Grip & Drift Physics
    const baseGrip = (1.25 + downforce * 0.05) * Math.max(0.2, surfaceGrip);
    let lateralGrip = baseGrip;

    if (inputs.handbrake) {
      lateralGrip *= 0.28; // Massive grip drop on handbrake
    }

    if (this.isDrifting) {
      lateralGrip *= 0.55; // Sustained power slide
    }

    // Lateral friction restitution
    const lateralAccel = -lateralSpeed * lateralGrip * 8.5;

    // 6. Angular Yaw Acceleration (Heading update)
    let turnRate = 0;
    if (Math.abs(forwardSpeed) > 0.1) {
      turnRate = (forwardSpeed / 2.5) * Math.sin(this.steerAngle);
      if (inputs.handbrake) {
        turnRate *= 1.8; // Handbrake spin assist
      }
      this.heading += turnRate * clampedDt;
    }

    // 7. Update Velocity in World Coordinates
    const updatedForwardDir = new THREE.Vector3(Math.sin(this.heading), 0, Math.cos(this.heading));
    const updatedRightDir = new THREE.Vector3(Math.cos(this.heading), 0, -Math.sin(this.heading));

    const newForwardSpeed = forwardSpeed + netForwardAccel * clampedDt;
    const newLateralSpeed = lateralSpeed + (-forwardSpeed * turnRate + lateralAccel) * clampedDt;

    this.velocity.copy(updatedForwardDir).multiplyScalar(newForwardSpeed)
      .add(updatedRightDir.clone().multiplyScalar(newLateralSpeed));

    // Rolling resistance
    this.velocity.multiplyScalar(Math.pow(0.985, clampedDt * 60));

    // Recalculate true slip angle from current velocity relative to new heading
    const postForward = this.velocity.dot(updatedForwardDir);
    const postLateral = this.velocity.dot(updatedRightDir);
    this.slipAngle = Math.atan2(postLateral, Math.max(0.5, Math.abs(postForward)));

    const slipThreshold = inputs.handbrake ? 0.04 : 0.18;
    this.isDrifting = (Math.abs(this.slipAngle) > slipThreshold && speedKmh > 15) || (inputs.handbrake && speedKmh > 10);

    this.position.addScaledVector(this.velocity, clampedDt);

    // 8. Brake Heat Accumulation & Cooling
    if (inputs.brake > 0.1 && speedKmh > 5) {
      this.brakeHeat = Math.min(1.0, this.brakeHeat + inputs.brake * 1.6 * clampedDt);
    } else {
      // Natural convective cooling
      const coolingRate = 0.15 + (speedKmh / 250) * 0.25;
      this.brakeHeat = Math.max(0.0, this.brakeHeat - coolingRate * clampedDt);
    }
  }

  public getState(): VehicleState {
    const totalSpeed = this.velocity.length();
    return {
      position: this.position.clone(),
      velocity: this.velocity.clone(),
      heading: this.heading,
      speedKmh: totalSpeed * 3.6,
      rpm: Math.round(this.rpm),
      gear: this.gear,
      steerAngle: this.steerAngle,
      slipAngle: this.slipAngle,
      lateralSlip: this.slipAngle,
      isDrifting: this.isDrifting,
      brakeHeat: this.brakeHeat,
      throttle: this.currentInputs.throttle,
      brake: this.currentInputs.brake,
      handbrake: this.currentInputs.handbrake,
    };
  }

  public setPosition(pos: THREE.Vector3, heading: number = 0): void {
    this.position.copy(pos);
    this.velocity.set(0, 0, 0);
    this.heading = heading;
  }
}
