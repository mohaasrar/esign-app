declare module 'react-signature-canvas' {
  import { Component } from 'react'

  interface SignatureCanvasProps {
    canvasProps?: React.CanvasHTMLAttributes<HTMLCanvasElement>
    backgroundColor?: string
    penColor?: string
    minWidth?: number
    maxWidth?: number
    minDistance?: number
    velocityFilterWeight?: number
    onBegin?: () => void
    onEnd?: () => void
  }

  class SignaturePad extends Component<SignatureCanvasProps> {
    clear(): void
    isEmpty(): boolean
    toDataURL(type?: string, encoderOptions?: number): string
    fromDataURL(dataURL: string, options?: { ratio?: number; width?: number; height?: number }): void
    getCanvas(): HTMLCanvasElement
    getTrimmedCanvas(): HTMLCanvasElement
  }

  export default SignaturePad
}
