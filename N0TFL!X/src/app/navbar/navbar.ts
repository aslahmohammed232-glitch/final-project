import { Component, HostListener } from '@angular/core';
import { RouterLink } from "@angular/router";
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, NgClass],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  isNavbarVisible = true;

  lastScrollTop = 0;

  @HostListener('window:scroll', [])

  onWindowScroll() {

    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > this.lastScrollTop) {

      this.isNavbarVisible = false;

    } else {

      this.isNavbarVisible = true;

    }

    this.lastScrollTop = scrollTop;
  }

}