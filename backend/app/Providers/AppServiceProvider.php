<?php

namespace App\Providers;

use Illuminate\Support\Facades\Notification;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // This 'extends' the notification system to support 'firebase'
        Notification::extend('firebase', function ($app) {
            return new class {
                public function send($notifiable, $notification)
                {
                    // This will look for the toFirebase() method in your Notification class
                    return $notification->toFirebase($notifiable);
                }
            };
        });
    }
}
