import { AfterViewInit, Directive, ElementRef, OnDestroy } from '@angular/core';

@Directive({ selector: '[appReveal]' })
export class RevealDirective implements AfterViewInit, OnDestroy {
  private observer?: IntersectionObserver;
  constructor(private readonly element: ElementRef<HTMLElement>) {}
  ngAfterViewInit(): void { this.observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { this.element.nativeElement.classList.add('is-visible'); this.observer?.unobserve(this.element.nativeElement); } }, { threshold: 0.12 }); this.observer.observe(this.element.nativeElement); }
  ngOnDestroy(): void { this.observer?.disconnect(); }
}
