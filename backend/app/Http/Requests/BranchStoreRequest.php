<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class BranchStoreRequest extends FormRequest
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
            'code' => 'required|string|max:25|unique:branches',
            'name' => 'required|string|max:100',
            'email' => 'required|string|email|unique:branches',
            'latitude' => 'required|numeric',
            'longitude' => 'required|numeric',
            'city' => 'required|string',
            'address' => 'required|string',
            'phone_number' => 'required|max:25',

            // 1. If all_time_active is false/0, opening and closing times are REQUIRED.
            // For AM/PM use h:i
            'opening_time' => 'required_if:all_time_active,false,0|nullable|date_format:H:i',
            'closing_time' => 'required_if:all_time_active,false,0|nullable|date_format:H:i',

            // 2. If opening_time or closing_time are missing, all_time_active must be true.
            'all_time_active' => 'boolean|required_without_all:opening_time,closing_time',

        ];
    }}
