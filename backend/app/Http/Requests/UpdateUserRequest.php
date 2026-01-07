<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateUserRequest extends FormRequest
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
            'first_name' => 'string|max:30',
            'last_name' => 'string|max:30',
            'phone_number' => 'phone:INTERNATIONAL|max:25',
            'location' => 'string|max:100',
            'address' => 'string',
            'profile_pic' => 'image|mimes:png,jpg,jpeg,jfif|max:2048'
        ];
    }
}
