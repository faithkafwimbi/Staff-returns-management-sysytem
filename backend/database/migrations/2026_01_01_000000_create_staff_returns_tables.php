<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        // Lookup tables (Province / District / Station columns on the sheet)
        Schema::create('provinces', function (Blueprint $t) {
            $t->id(); $t->string('name')->unique(); $t->timestamps();
        });
        Schema::create('districts', function (Blueprint $t) {
            $t->id(); $t->foreignId('province_id')->constrained()->cascadeOnDelete();
            $t->string('name'); $t->timestamps(); $t->unique(['province_id','name']);
        });
        Schema::create('stations', function (Blueprint $t) { // schools / offices
            $t->id(); $t->foreignId('district_id')->constrained()->cascadeOnDelete();
            $t->string('name'); $t->string('type')->default('School');
            $t->timestamps(); $t->unique(['district_id','name']);
        });
        Schema::create('positions', function (Blueprint $t) {
            $t->id(); $t->string('title')->unique(); $t->timestamps();
        });
        Schema::create('salary_scales', function (Blueprint $t) {
            $t->id(); $t->string('scale')->unique(); $t->timestamps();
        });

        // Approved establishment -> used to detect SHORTAGES (objective 3)
        Schema::create('establishments', function (Blueprint $t) {
            $t->id(); $t->foreignId('station_id')->constrained()->cascadeOnDelete();
            $t->foreignId('position_id')->constrained();
            $t->unsignedInteger('approved_posts'); $t->timestamps();
            $t->unique(['station_id','position_id']);
        });

        // Users (HR managers / head teachers / admins)
        Schema::table('users', function (Blueprint $t) {
            $t->string('role')->default('hr_manager');
            $t->foreignId('district_id')->nullable()->constrained();
        });

        // EMPLOYEE MASTER RECORD - one row per person (columns of the Excel sheet)
        Schema::create('employees', function (Blueprint $t) {
            $t->id();
            $t->foreignId('station_id')->constrained();                // Station
            $t->string('name');                                         // Name
            $t->enum('gender', ['Male','Female']);                      // Gender
            $t->date('date_of_birth');                                  // Date of Birth
            $t->enum('marital_status', ['Single','Married','Divorced','Widowed'])->nullable();
            $t->string('nrc_no')->unique();                             // NRC No.
            $t->string('ts_no')->nullable();                            // TS/No.
            $t->string('aes_no')->nullable();                           // AE/S No.
            $t->string('employee_no')->unique();                        // Employee No.
            $t->foreignId('first_position_id')->nullable()->constrained('positions');       // Position (first appointment)
            $t->foreignId('substantive_position_id')->nullable()->constrained('positions'); // Substantive position
            $t->foreignId('current_position_id')->nullable()->constrained('positions');     // Current position
            $t->foreignId('salary_scale_id')->nullable()->constrained();                    // Salary scale
            $t->date('date_first_appointment')->nullable();             // Date of first appointment
            $t->date('date_present_appointment')->nullable();           // Date of present appointment
            $t->boolean('officer_confirmed')->default(false);           // Officer confirmed (Yes/No)
            $t->date('expected_confirmation_date')->nullable();         // Expected date of confirmation / sub promotion
            $t->string('allowances_entitled')->nullable();              // Allowances entitled
            $t->enum('employment_status', ['Permanent','Contract'])->default('Permanent');
            $t->text('contract_details')->nullable();                   // Contract details
            $t->date('retirement_date')->nullable();                    // Retirement date
            $t->date('end_of_contract')->nullable();                    // End of contract
            $t->foreignId('payroll_station_id')->nullable()->constrained('stations');       // Payroll point (station)
            $t->string('nationality')->default('Zambian');              // Nationality
            $t->string('cell_number')->nullable();                      // Cell number
            $t->text('remarks')->nullable();                            // Remarks
            $t->boolean('active')->default(true);
            $t->timestamps();
            $t->index(['station_id','current_position_id']);
        });

        // Qualification / Year obtained / Specialisation-Major (many per employee)
        Schema::create('qualifications', function (Blueprint $t) {
            $t->id(); $t->foreignId('employee_id')->constrained()->cascadeOnDelete();
            $t->string('qualification');
            $t->year('year_obtained')->nullable();
            $t->string('specialisation')->nullable();
            $t->timestamps();
        });

        // MONTHLY STAFF RETURN header ("District ... Staff returns for ... (Month)")
        Schema::create('staff_returns', function (Blueprint $t) {
            $t->id(); $t->foreignId('district_id')->constrained();
            $t->unsignedTinyInteger('month'); $t->unsignedSmallInteger('year');
            $t->enum('status', ['Draft','Submitted','Approved'])->default('Draft');
            $t->foreignId('submitted_by')->nullable()->constrained('users');
            $t->timestamp('submitted_at')->nullable(); $t->timestamps();
            $t->unique(['district_id','month','year']);
        });

        // Snapshot of each employee's details for that month (keeps history accurate)
        Schema::create('staff_return_entries', function (Blueprint $t) {
            $t->id(); $t->foreignId('staff_return_id')->constrained()->cascadeOnDelete();
            $t->foreignId('employee_id')->constrained();
            $t->foreignId('station_id')->constrained();
            $t->foreignId('current_position_id')->nullable()->constrained('positions');
            $t->foreignId('salary_scale_id')->nullable()->constrained();
            $t->enum('employment_status', ['Permanent','Contract']);
            $t->boolean('officer_confirmed')->default(false);
            $t->text('remarks')->nullable(); $t->timestamps();
            $t->unique(['staff_return_id','employee_id']);
        });
    }

    public function down(): void
    {
        foreach (['staff_return_entries','staff_returns','qualifications','employees','establishments','salary_scales','positions','stations','districts','provinces'] as $tbl) Schema::dropIfExists($tbl);
        Schema::table('users', fn(Blueprint $t) => $t->dropColumn(['role','district_id']));
    }
};
