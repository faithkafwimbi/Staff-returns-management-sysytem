<?php
namespace App\Http\Controllers;
use App\Models\Employee;
use Illuminate\Http\Request;

class EmployeeController extends Controller {
    private function rules($id = null): array {
        return [
            'station_id'=>'required|exists:stations,id','name'=>'required|string|max:150',
            'gender'=>'required|in:Male,Female','date_of_birth'=>'required|date',
            'marital_status'=>'nullable|in:Single,Married,Divorced,Widowed',
            'nrc_no'=>'required|unique:employees,nrc_no,'.$id,'employee_no'=>'required|unique:employees,employee_no,'.$id,
            'ts_no'=>'nullable','aes_no'=>'nullable',
            'first_position_id'=>'nullable|exists:positions,id','substantive_position_id'=>'nullable|exists:positions,id',
            'current_position_id'=>'nullable|exists:positions,id','salary_scale_id'=>'nullable|exists:salary_scales,id',
            'date_first_appointment'=>'nullable|date','date_present_appointment'=>'nullable|date',
            'officer_confirmed'=>'boolean','expected_confirmation_date'=>'nullable|date',
            'allowances_entitled'=>'nullable','employment_status'=>'required|in:Permanent,Contract',
            'contract_details'=>'nullable','retirement_date'=>'nullable|date','end_of_contract'=>'nullable|date',
            'payroll_station_id'=>'nullable|exists:stations,id','nationality'=>'nullable','cell_number'=>'nullable','remarks'=>'nullable',
        ];
    }
    public function index(Request $r) {
        return Employee::with(['station','currentPosition'])->where('active',true)
            ->when($r->station_id, fn($q,$v)=>$q->where('station_id',$v))
            ->when($r->q, fn($q,$v)=>$q->where(fn($w)=>$w->where('name','like',"%$v%")->orWhere('nrc_no','like',"%$v%")->orWhere('employee_no','like',"%$v%")))
            ->orderBy('name')->paginate(30);
    }
    public function show(Employee $employee) { return $employee->load(['station','currentPosition','qualifications']); }
    public function store(Request $r) {
        $e = Employee::create($r->validate($this->rules()));
        foreach ($r->input('qualifications',[]) as $q) $e->qualifications()->create($q);
        return response()->json($e->load('qualifications'),201);
    }
    public function update(Request $r, Employee $employee) {
        $employee->update($r->validate($this->rules($employee->id))); return $employee;
    }
    public function destroy(Employee $employee) { $employee->update(['active'=>false]); return ['ok'=>true]; }
}
