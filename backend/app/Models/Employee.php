<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Employee extends Model {
    protected $guarded = [];
    protected $casts = ['officer_confirmed'=>'boolean','active'=>'boolean'];
    public function station() { return $this->belongsTo(Station::class); }
    public function currentPosition() { return $this->belongsTo(Position::class,'current_position_id'); }
    public function qualifications() { return $this->hasMany(Qualification::class); }
}
