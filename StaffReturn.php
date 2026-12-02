<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;
class StaffReturn extends Model {
    protected $guarded = [];
    protected $attributes = ['status' => 'Draft'];
    public function entries() { return DB::table('staff_return_entries')->where('staff_return_id',$this->id); }
}
