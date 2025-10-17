import { cn } from "@/lib/utils"
import { useEffect, useRef, useState } from "react"

interface SpringOptions {
  stiffness: number
  damping: number
}

interface BubbleColors {
  first: string
  second: string
  third: string
  fourth: string
  fifth: string
  sixth: string
}

interface BubbleBackgroundProps extends React.ComponentProps<"div"> {
  interactive?: boolean
  transition?: SpringOptions
  colors?: BubbleColors
}

export const BubbleBackground = ({ 
  interactive = false,
  transition = { stiffness: 100, damping: 20 },
  colors = {
    first: "18,113,255",
    second: "221,74,255", 
    third: "0,220,255",
    fourth: "200,50,50",
    fifth: "180,180,50",
    sixth: "140,100,255"
  },
  className,
  ...props
}: BubbleBackgroundProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()
  const bubblesRef = useRef<Bubble[]>([])
  const mouseRef = useRef({ x: 0, y: 0 })
  const [mounted, setMounted] = useState(false)

  const colorArray = [
    `rgb(${colors.first})`,
    `rgb(${colors.second})`,
    `rgb(${colors.third})`,
    `rgb(${colors.fourth})`,
    `rgb(${colors.fifth})`,
    `rgb(${colors.sixth})`
  ]

  class Bubble {
    x: number
    y: number
    size: number
    speedX: number
    speedY: number
    opacity: number
    color: string
    targetX: number
    targetY: number
    velX: number
    velY: number

    constructor(canvas: HTMLCanvasElement) {
      this.x = Math.random() * canvas.width
      this.y = canvas.height + Math.random() * 100
      this.size = Math.random() * 100 + 50
      this.speedX = (Math.random() - 0.5) * 2
      this.speedY = -Math.random() * 2 - 1
      this.opacity = Math.random() * 0.3 + 0.1
      this.color = colorArray[Math.floor(Math.random() * colorArray.length)]
      this.targetX = this.x
      this.targetY = this.y
      this.velX = 0
      this.velY = 0
    }

    update(canvas: HTMLCanvasElement, mouse: { x: number, y: number }) {
      // Basic floating movement
      this.x += this.speedX
      this.y += this.speedY

      // Interactive mouse effect
      if (interactive) {
        const dx = mouse.x - this.x
        const dy = mouse.y - this.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        
        if (distance < 200) {
          const force = (200 - distance) / 200
          this.targetX = this.x - (dx / distance) * force * 50
          this.targetY = this.y - (dy / distance) * force * 50
        } else {
          this.targetX = this.x
          this.targetY = this.y
        }

        // Spring physics
        const springX = (this.targetX - this.x) * transition.stiffness * 0.001
        const springY = (this.targetY - this.y) * transition.stiffness * 0.001
        
        this.velX += springX
        this.velY += springY
        
        this.velX *= transition.damping * 0.001
        this.velY *= transition.damping * 0.001
        
        this.x += this.velX
        this.y += this.velY
      }

      // Reset bubble when it goes off screen
      if (this.y < -this.size) {
        this.y = canvas.height + Math.random() * 100
        this.x = Math.random() * canvas.width
      }
      if (this.x < -this.size) {
        this.x = canvas.width + this.size
      }
      if (this.x > canvas.width + this.size) {
        this.x = -this.size
      }

      // Floating wave effect
      this.x += Math.sin(Date.now() * 0.001 + this.y * 0.005) * 0.8
    }

    draw(ctx: CanvasRenderingContext2D) {
      ctx.save()
      ctx.globalAlpha = this.opacity
      
      // Create radial gradient
      const gradient = ctx.createRadialGradient(
        this.x, this.y, 0,
        this.x, this.y, this.size
      )
      gradient.addColorStop(0, this.color)
      gradient.addColorStop(0.7, this.color.replace('rgb', 'rgba').replace(')', ', 0.7)'))
      gradient.addColorStop(1, this.color.replace('rgb', 'rgba').replace(')', ', 0)'))

      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }
  }

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX
      mouseRef.current.y = e.clientY
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)
    
    if (interactive) {
      window.addEventListener('mousemove', handleMouseMove)
    }

    // Create bubbles
    const numBubbles = 6
    bubblesRef.current = []
    for (let i = 0; i < numBubbles; i++) {
      bubblesRef.current.push(new Bubble(canvas))
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      bubblesRef.current.forEach(bubble => {
        bubble.update(canvas, mouseRef.current)
        bubble.draw(ctx)
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (interactive) {
        window.removeEventListener('mousemove', handleMouseMove)
      }
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [mounted, interactive, transition, colors])

  if (!mounted) {
    return null
  }

  return (
    <div
      className={cn(
        "fixed inset-0 z-0",
        className
      )}
      {...props}
    >
      <canvas
        ref={canvasRef}
        className={cn(
          "pointer-events-none absolute inset-0 w-full h-full",
          interactive && "pointer-events-auto"
        )}
      />
    </div>
  )
}