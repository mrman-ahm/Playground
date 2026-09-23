import { useEffect, useRef } from 'react'

export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext('webgl', { antialias: false, alpha: true })
    if (!gl) return

    // Vertex shader
    const vsSource = `
      attribute vec2 position;
      varying vec2 vUv;
      void main() {
        vUv = position * 0.5 + 0.5;
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `

    // Fragment shader: dynamic chromatic caustic ripples and atmospheric light tension
    const fsSource = `
      precision highp float;
      varying vec2 vUv;
      uniform float uTime;
      uniform vec2 uMouse;
      uniform vec2 uResolution;

      // Simplex noise approximation
      vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

      float snoise(vec2 v) {
        const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
        vec2 i  = floor(v + dot(v, C.yy));
        vec2 x0 = v -   i + dot(i, C.xx);
        vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
        vec4 x12 = x0.xyxy + C.xxzz;
        x12.xy -= i1;
        i = mod289(i);
        vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
        vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
        m = m*m;
        m = m*m;
        vec3 x = 2.0 * fract(p * C.www) - 1.0;
        vec3 h = abs(x) - 0.5;
        vec3 ox = floor(x + 0.5);
        vec3 a0 = x - ox;
        m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
        vec3 g;
        g.x  = a0.x  * x0.x  + h.x  * x0.y;
        g.yz = a0.yz * x12.xz + h.yz * x12.yw;
        return 130.0 * dot(m, g);
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / uResolution.xy;
        vec2 aspect = vec2(uResolution.x / uResolution.y, 1.0);
        vec2 p = (uv - 0.5) * aspect;
        vec2 m = (uMouse - 0.5) * aspect;

        float distToMouse = length(p - m);
        float mouseInfluence = smoothstep(0.8, 0.0, distToMouse);

        // Fluid time coordinate
        float t = uTime * 0.25;

        // Domain warping noise
        float n1 = snoise(p * 1.8 + vec2(t * 0.3, -t * 0.2));
        float n2 = snoise(p * 2.5 + vec2(-t * 0.2, t * 0.4) + n1 * 0.6);
        float n3 = snoise(p * 4.0 + n2 * 0.8 + m * 0.5);

        // Structural wave lines
        float lines = sin(p.y * 30.0 + n2 * 6.0 + mouseInfluence * 4.0);
        lines = smoothstep(0.7, 0.95, lines) * 0.15;

        // Base atmospheric palette: deep carbon with vermilion heat currents
        vec3 colCarbon = vec3(0.04, 0.04, 0.04);
        vec3 colVermilion = vec3(1.0, 0.22, 0.08); // #FF3815
        vec3 colPaper = vec3(0.95, 0.94, 0.92);

        // Caustic flare around mouse position
        float flare = exp(-distToMouse * 3.5) * 0.55;
        
        // Energy currents
        float energy = smoothstep(0.1, 0.7, n3) * 0.4 + flare;

        vec3 color = mix(colCarbon, colVermilion * 0.45, energy * 0.8);
        color += colVermilion * flare * 0.6;
        color += colPaper * lines * 0.3;

        // Vignette
        float vignette = smoothstep(1.2, 0.2, length(p));
        color *= vignette;

        gl_FragColor = vec4(color, 0.85);
      }
    `

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type)
      if (!shader) return null
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader)
        return null
      }
      return shader
    }

    const vertexShader = compileShader(gl.VERTEX_SHADER, vsSource)
    const fragmentShader = compileShader(gl.FRAGMENT_SHADER, fsSource)
    if (!vertexShader || !fragmentShader) return

    const program = gl.createProgram()
    if (!program) return
    gl.attachShader(program, vertexShader)
    gl.attachShader(program, fragmentShader)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return

    gl.useProgram(program)

    // Setup geometry (full screen quad)
    const positionBuffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([
        -1.0, -1.0,
         1.0, -1.0,
        -1.0,  1.0,
        -1.0,  1.0,
         1.0, -1.0,
         1.0,  1.0,
      ]),
      gl.STATIC_DRAW
    )

    const positionLocation = gl.getAttribLocation(program, 'position')
    gl.enableVertexAttribArray(positionLocation)
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0)

    const uTimeLoc = gl.getUniformLocation(program, 'uTime')
    const uMouseLoc = gl.getUniformLocation(program, 'uMouse')
    const uResolutionLoc = gl.getUniformLocation(program, 'uResolution')

    let mouseX = 0.5
    let mouseY = 0.5
    let targetMouseX = 0.5
    let targetMouseY = 0.5

    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      targetMouseX = (e.clientX - rect.left) / rect.width
      targetMouseY = 1.0 - (e.clientY - rect.top) / rect.height
    }

    window.addEventListener('mousemove', handlePointerMove, { passive: true })

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = canvas.clientWidth * dpr
      canvas.height = canvas.clientHeight * dpr
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uResolutionLoc, canvas.width, canvas.height)
    }

    resize()
    window.addEventListener('resize', resize)

    let animationId: number
    const startTime = performance.now()

    const render = () => {
      const elapsedTime = (performance.now() - startTime) * 0.001

      // Smooth mouse lerp
      mouseX += (targetMouseX - mouseX) * 0.05
      mouseY += (targetMouseY - mouseY) * 0.05

      gl.uniform1f(uTimeLoc, elapsedTime)
      gl.uniform2f(uMouseLoc, mouseX, mouseY)

      gl.drawArrays(gl.TRIANGLES, 0, 6)
      animationId = requestAnimationFrame(render)
    }

    render()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('mousemove', handlePointerMove)
      window.removeEventListener('resize', resize)
      gl.deleteProgram(program)
      gl.deleteShader(vertexShader)
      gl.deleteShader(fragmentShader)
      gl.deleteBuffer(positionBuffer)
    }
  }, [])

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full pointer-events-none opacity-60 mix-blend-screen"
      style={{ filter: 'contrast(1.15) brightness(0.95)' }}
    />
  )
}
