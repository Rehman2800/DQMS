<?php


namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;
use Kreait\Laravel\Firebase\Facades\Firebase;
use Kreait\Firebase\Messaging\CloudMessage;
use Kreait\Firebase\Messaging\Notification as FirebaseNotification;

class WebPushNotification extends Notification
{
    use Queueable;

    protected $title;
    protected $body;

    public function __construct($title, $body)
    {
        $this->title = $title;
        $this->body = $body;
    }

// Define which channels this notification uses
    public function via($notifiable)
    {
        return ['firebase']; // We will trigger this manually or via a custom driver
    }

    /**
     * Custom method to send Firebase message
     * $notifiable is the User model instance
     */
    public function toFirebase($notifiable)
    {
// Get all tokens for the user (from your fcm_tokens table)
        $tokens = $notifiable->fcmTokens()->pluck('token')->toArray();

        if (empty($tokens)) {
            return;
        }

        $notification = FirebaseNotification::create($this->title, $this->body);

        $message = CloudMessage::new()
            ->withNotification($notification)
            ->withData([
                'click_action' => config('app.url') . '/dashboard',
                'user_id' => (string)$notifiable->id, // Matching your foreign key logic
            ]);

        return Firebase::messaging()->sendMulticast($message, $tokens);
    }
}
