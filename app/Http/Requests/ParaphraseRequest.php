<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ParaphraseRequest extends FormRequest
{
    public function authorize(): bool { return true; }

    public function rules(): array
    {
        return [
            'input_text' => 'required|string|min:20',
            'level' => 'required|in:ringan,sedang,formal',
            'mode' => 'required|in:rule_based,ai',
        ];
    }
}
