<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Password;

class UserStoreRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'first_name' => 'required|string|max:30',
            'last_name' => 'required|string|max:30',
            'email' => 'required|email|unique:users,email|max:50',
            'password' => ['required', 'confirmed', Password::min(8)->letters()->mixedCase()->numbers()->symbols()->max(255)->uncompromised()],
            'gender' => 'required|in:male,female,prefer_not_to_say',
            'date_of_birth' => 'required|date',
            'phone_number' => 'required|phone:INTERNATIONAL|max:25',
            'location' => 'required|string|max:100',
            'address' => 'required|string',
            'profile_pic' => 'image|mimes:png,jpg,jpeg,jfif|max:2048',
        ];
    }


    public function messages()
    {
        return [
            'password.confirmed'=> 'Password and Confirm Password does not match',
            'phone_number.required' => 'Please enter phone number',
            'phone_number.phone' => 'Invalid format'
        ];

    }


}
