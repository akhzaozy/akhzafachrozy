declare module 'animejs' {
  interface AnimeParams {
    targets?: any
    duration?: number
    delay?: number | ((el: any, i: number) => number)
    easing?: string
    loop?: boolean | number
    direction?: string
    autoplay?: boolean
    round?: number
    opacity?: any
    translateX?: any
    translateY?: any
    translateZ?: any
    rotate?: any
    scale?: any
    scaleX?: any
    scaleY?: any
    width?: any
    height?: any
    innerHTML?: any
    borderColor?: any
    [prop: string]: any
    update?: (anim: AnimeInstance) => void
    complete?: (anim: AnimeInstance) => void
    begin?: (anim: AnimeInstance) => void
  }
  interface AnimeInstance {
    play(): void
    pause(): void
    restart(): void
    reverse(): void
    seek(time: number): void
    animations: any[]
    currentTime: number
    progress: number
    paused: boolean
    completed: boolean
  }
  interface AnimeStagger {
    (value: number, options?: any): (el: any, i: number) => number
  }
  interface AnimeStatic {
    (params: AnimeParams): AnimeInstance
    stagger: (value: number | string, options?: any) => (el: any, i: number) => number
    timeline(params?: AnimeParams): AnimeInstance
    running: AnimeInstance[]
    remove(targets: any): void
    get(targets: any, prop: string): any
    set(targets: any, props: object): void
    random(min: number, max: number): number
    easings: { [key: string]: any }
  }
  const anime: AnimeStatic
  export default anime
}
