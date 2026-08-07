import { Component, OnInit, OnDestroy, NgZone, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar implements OnInit, OnDestroy {
  isScrolled = false;
  private scrollListener!: () => void;

  constructor(private ngZone: NgZone, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.ngZone.runOutsideAngular(() => {
      this.scrollListener = () => {
        // Check window scroll position
        const windowScroll =
          window.pageYOffset ||
          document.documentElement.scrollTop ||
          document.body.scrollTop ||
          0;

        // Fallback check: in case your .main-page-container has overflow-y: scroll
        const mainContainer = document.querySelector('.main-page-container');
        const containerScroll = mainContainer ? mainContainer.scrollTop : 0;

        const currentScroll = Math.max(windowScroll, containerScroll);

        // Toggle state once scrolled past 30px
        const shouldScroll = currentScroll > 30;
        if (this.isScrolled !== shouldScroll) {
          this.ngZone.run(() => {
            this.isScrolled = shouldScroll;
            this.cdr.detectChanges(); // Forces Angular to refresh the template view
          });
        }
      };

      // true = capture phase, catching scrolls on nested scroll wrappers
      window.addEventListener('scroll', this.scrollListener, true);
    });
  }

  ngOnDestroy(): void {
    if (this.scrollListener) {
      window.removeEventListener('scroll', this.scrollListener, true);
    }
  }
}
