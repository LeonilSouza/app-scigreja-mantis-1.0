// angular import
import { Component, Input, OnInit, output, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { GLOBALS, MantisConfig } from 'src/app/app-config';
import { AuthenticationService } from 'src/app/services/authentication.service';

// third party
import { TranslateService } from '@ngx-translate/core';
import screenfull from 'screenfull';

// icon
import { IconService } from '@ant-design/icons-angular';
import {
  WindowsOutline,
  TranslationOutline,
  BellOutline,
  MailOutline,
  FullscreenOutline,
  SettingOutline,
  FullscreenExitOutline,
  GiftOutline,
  MessageOutline,
  PhoneOutline,
  CheckCircleOutline,
  CloseOutline,
  LogoutOutline,
  EditOutline,
  UserOutline,
  ProfileOutline,
  WalletOutline,
  QuestionCircleOutline,
  LockOutline,
  CommentOutline,
  UnorderedListOutline,
  ArrowRightOutline
} from '@ant-design/icons-angular/icons';
import { StorageService } from 'src/app/services/storage.service';
import { UsuarioService } from 'src/app/services/usuario.service';
import { UserDTO, UsuarioDTO } from 'src/app/models/usuario.dto';
import { NgbDropdown } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-nav-right',
  imports: [
    SharedModule, 
    RouterModule,
    SharedModule
  ],
  templateUrl: './nav-right.component.html',
  styleUrls: ['./nav-right.component.scss'],
  providers: [NgbDropdown]
})
export class NavRightComponent implements OnInit {
  authenticationService = inject(AuthenticationService);
  private translate = inject(TranslateService);
  private iconService = inject(IconService);
  private storage = inject(StorageService);
  private usuarioService = inject(UsuarioService);
  private router = inject(Router);

  user!: UserDTO;

  nomeIgreja: string = GLOBALS.nomeIgreja;
  imageUrl: string = GLOBALS.imageUrl;
  nomeUsuario?: string = GLOBALS.nomeUsuario;
  acessoId!: number;
  usuario: UsuarioDTO = new UsuarioDTO();
  perfis0!: string;
  perfis1!: string;
  perfil!: string;

  // public props
  @Input() styleSelectorToggle!: boolean;
  readonly Customize = output();
  windowWidth: number;
  screenFull: boolean = true;

  // constructor
  constructor() {
    this.windowWidth = window.innerWidth;
    this.iconService.addIcon(
      ...[
        WindowsOutline,
        TranslationOutline,
        BellOutline,
        MailOutline,
        FullscreenOutline,
        SettingOutline,
        FullscreenExitOutline,
        GiftOutline,
        MessageOutline,
        SettingOutline,
        PhoneOutline,
        CheckCircleOutline,
        CloseOutline,
        LogoutOutline,
        EditOutline,
        UserOutline,
        ProfileOutline,
        WalletOutline,
        QuestionCircleOutline,
        LockOutline,
        CommentOutline,
        UnorderedListOutline,
        ArrowRightOutline
      ]
    );
  }

  // life cycle
  ngOnInit() {
    setTimeout(() => {
      this.useLanguage(MantisConfig.i18n);
    }, 0);
     this.checkLocalUser();
  }

   checkLocalUser() {
    const localToken = this.storage.getLocalToken();
    const localUser = this.storage.getLocalUser();
    if (localToken && localUser.email) {
      const email = localUser.email;
      this.usuarioService
        .getUsuarioFromEmail(email)
        .subscribe({
          next: (response) => {
            this.usuario = response;
            this.nomeUsuario = this.usuario.name;
            this.nomeIgreja = response['igrejas'][0].nome;
            this.perfis0 = response['perfis'][0]
            this.perfis1 = response['perfis'][1]
            
            GLOBALS.nomeUsuario = this.usuario.name;

            this.perfis();

          },
          error: () => {}
        });
    } else {
      this.router.navigate(['login'])
    }
  }

  private perfis() {// perfil de ADMIN
    if (this.perfis0 === 'ADMIN' || this.perfis1 === 'ADMIN') { // Se for ADMIN
      GLOBALS.perfil = 'ADMIN'
      this.perfil='ADMIN'
    } else { // Se for USUARIO
      GLOBALS.perfil = 'USUARIO'
      this.perfil='USUARIO'
    }
  }

  // public method
  // user according language change of sidebar menu item
  useLanguage(language: string) {
    this.translate.use(language);
  }

   profile = [
    {
      icon: 'edit',
      title: 'Edit Profile',
      url: '/maintenance/error-404'
      
    },
    {
      icon: 'user',
      title: 'View Profile',
      url: '/maintenance/error-404'
    },
    {
      icon: 'profile',
      title: 'Social Profile'
    },
    {
      icon: 'wallet',
      title: 'Billing'
    }
  ];

  setting = [
    {
      icon: 'question-circle',
      title: 'Support'
    },
    {
      icon: 'user',
      title: 'Account Settings'
    },
    {
      icon: 'lock',
      title: 'Privacy Center'
    },
    {
      icon: 'comment',
      title: 'Feedback'
    },
    {
      icon: 'unordered-list',
      title: 'History'
    }
  ];

  megaMenus = [
    {
      name: 'Authentication',
      children: [
        {
          title: 'Login',
          url: '/auth/login'
        },
        {
          title: 'Register',
          url: '/auth/register'
        },
        {
          title: 'Reset Password',
          url: '/auth/reset-password'
        },
        {
          title: 'Forgot Password',
          url: '/auth/forgot-password'
        },
        {
          title: 'Verification Code',
          url: '/auth/code-verify'
        }
      ]
    },
    {
      name: 'Other Pages',
      children: [
        {
          title: 'About Us',
          url: '/',
          target: '_blank'
        },
        {
          title: 'Contact Us',
          url: '/contact-us',
          target: '_blank'
        },
        {
          title: 'Pricing',
          url: '/price'
        },
        {
          title: 'Payment',
          url: '/user/user-profile'
        },
        {
          title: 'Landing',
          url: '/',
          target: '_blank'
        }
      ]
    },
    {
      name: 'MainTenance Pages',
      children: [
        {
          title: 'Construction',
          url: '/maintenance/under-construct',
          target: '_blank'
        },
        {
          title: 'Coming Soon',
          url: '/maintenance/coming-soon',
          target: '_blank'
        },
        {
          title: '404 Error',
          url: '/maintenance/error-404'
        }
      ]
    }
  ];

  customize() {
    this.styleSelectorToggle = !this.styleSelectorToggle;
    this.Customize.emit();
  }

  logout() {
    this.authenticationService.logout();
  }

  // full screen toggle
  toggleFullscreen() {
    this.screenFull = screenfull.isFullscreen;
    if (screenfull.isEnabled) {
      screenfull.toggle();
    }
  }
}
