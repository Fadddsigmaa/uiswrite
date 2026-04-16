<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
{
    Schema::create('paraphrase_details', function (Blueprint $table) {
        $table->id();
        $table->foreignId('paraphrase_id')->constrained('paraphrases')->onDelete('cascade');
        $table->string('kata_asli');
        $table->string('kata_hasil');
        $table->timestamp('created_at')->useCurrent();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('paraphrase_details');
    }
};
