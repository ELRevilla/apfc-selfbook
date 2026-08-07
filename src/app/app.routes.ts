import { Routes } from '@angular/router';


export const routes: Routes = [

  {
    path: '',

    loadComponent: () =>
      import('./layouts/main-layout/main-layout')
        .then(m => m.MainLayout),

    children: [

      {
        path: '',

        loadComponent: () =>
          import('./features/home/pages/home/home')
            .then(m => m.Home)
      },


      {
        path: 'schedules',

        loadComponent: () =>
          import('./features/schedules/pages/schedule-list/schedule-list')
            .then(m => m.ScheduleList)
      },


      {
        path: 'bookings',

        loadComponent: () =>
          import('./features/bookings/pages/booking-list/booking-list')
            .then(m => m.BookingList)
      },


      {
        path: 'bookings/create',

        loadComponent: () =>
          import('./features/bookings/pages/create-booking/create-booking')
            .then(m => m.CreateBooking)
      }

    ]
  },


  {
    path: 'login',

    loadComponent: () =>
      import('./features/auth/pages/login/login')
        .then(m => m.Login)
  },


  {
    path: '**',

    redirectTo: ''

  }

];
