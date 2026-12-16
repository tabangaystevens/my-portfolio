import { Component, input } from '@angular/core';
import { RevealDirective } from './reveal.directive';

@Component({ selector: 'app-section-heading', imports: [RevealDirective], template: `<div appReveal class="reveal grid gap-8 md:grid-cols-[.55fr_1.45fr]"><p class="font-mono text-[10px] font-semibold uppercase tracking-[.15em] text-[#94979c]">{{ number() }}</p><div><h2 class="max-w-4xl text-[clamp(2.45rem,5.6vw,4.9rem)] font-semibold leading-[.94] tracking-[-.075em]">{{ title() }} <em>{{ accent() }}</em></h2>@if (copy()) { <p class="mt-7 max-w-lg text-base leading-7 text-[#9da1a5]">{{ copy() }}</p> }</div></div>`, styles: [`em { color: #cbff5d; font-family: Georgia, serif; font-weight: 400; }`] })
export class SectionHeadingComponent { number = input.required<string>(); title = input.required<string>(); accent = input(''); copy = input(''); }
