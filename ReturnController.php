<?php
namespace App\Http\Controllers;
use App\Models\{Employee,StaffReturn};
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReturnController extends Controller {
    public function index(Request $r) {
        return StaffReturn::where('district_id',$r->user()->district_id)->orderByDesc('year')->orderByDesc('month')->get();
    }
    // Generate the monthly return automatically from employee master data
    public function generate(Request $r) {
        $d = $r->validate(['month'=>'required|integer|between:1,12','year'=>'required|integer|min:2000']);
        return DB::transaction(function () use ($r,$d) {
            $ret = StaffReturn::firstOrCreate(['district_id'=>$r->user()->district_id,'month'=>$d['month'],'year'=>$d['year']]);
            if ($ret->status !== 'Draft') return response()->json(['message'=>'Return already submitted'],422);
            $ret->entries()->delete();
            Employee::where('active',true)->whereHas('station',fn($q)=>$q->where('district_id',$ret->district_id))->each(
                fn($e)=>DB::table('staff_return_entries')->insert([
                    'staff_return_id'=>$ret->id,'employee_id'=>$e->id,'station_id'=>$e->station_id,
                    'current_position_id'=>$e->current_position_id,'salary_scale_id'=>$e->salary_scale_id,
                    'employment_status'=>$e->employment_status,'officer_confirmed'=>$e->officer_confirmed,
                    'remarks'=>$e->remarks,'created_at'=>now(),'updated_at'=>now()]));
            return $ret;
        });
    }
    public function submit(Request $r, StaffReturn $return) {
        $return->update(['status'=>'Submitted','submitted_by'=>$r->user()->id,'submitted_at'=>now()]); return $return;
    }
    // The Excel-style sheet for one return
    public function show(StaffReturn $return) {
        return DB::table('staff_return_entries as e')->join('employees as m','m.id','=','e.employee_id')
            ->join('stations as s','s.id','=','e.station_id')->leftJoin('positions as p','p.id','=','e.current_position_id')
            ->leftJoin('salary_scales as ss','ss.id','=','e.salary_scale_id')->where('e.staff_return_id',$return->id)
            ->select('m.*','s.name as station','p.title as current_position','ss.scale as salary_scale','e.employment_status as status')->get();
    }
    // Shortages = approved posts minus actual staff (objective 3)
    public function shortages(Request $r) {
        return DB::select("
          SELECT s.name station, p.title position, es.approved_posts,
                 COUNT(e.id) actual, (CAST(es.approved_posts AS SIGNED) - CAST(COUNT(e.id) AS SIGNED)) shortage
          FROM establishments es
          JOIN stations s ON s.id=es.station_id AND s.district_id=?
          JOIN positions p ON p.id=es.position_id
          LEFT JOIN employees e ON e.station_id=es.station_id AND e.current_position_id=es.position_id AND e.active=1
          GROUP BY s.name,p.title,es.approved_posts HAVING shortage<>0 ORDER BY shortage DESC",
          [$r->user()->district_id]);
    }
    public function lookups() {
        return ['stations'=>DB::table('stations')->get(),'positions'=>DB::table('positions')->get(),'salary_scales'=>DB::table('salary_scales')->get()];
    }
}
