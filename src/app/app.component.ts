// angular import
import { Component, OnInit, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';

// project import
import { SpinnerComponent } from './theme/shared/components/spinner/spinner.component';
import { StorageService } from './services/storage.service';
import { GLOBALS } from './app-config';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  imports: [RouterOutlet, SpinnerComponent],
})
export class AppComponent implements OnInit {
  private router = inject(Router);
  private storage = inject(StorageService);

  // public props
  title = 'scigreja';

  // Life cycle events
  ngOnInit() {
    this.storage.resetLogin();
    this.router.events.subscribe((evt) => {
      if (!(evt instanceof NavigationEnd)) {
        return;
      }
      window.scrollTo(0, 0);
    });
  }
}
