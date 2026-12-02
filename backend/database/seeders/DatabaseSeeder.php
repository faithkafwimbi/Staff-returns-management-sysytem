<?php
namespace Database\Seeders;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\{DB,Hash};

class DatabaseSeeder extends Seeder {
    public function run(): void {
        $now = ['created_at'=>now(),'updated_at'=>now()];
        $pid = DB::table('provinces')->insertGetId(['name'=>'Northern Province']+$now);
        foreach (['Kasama','Mbala','Mporokoso','Mungwi','Luwingu'] as $d)
            DB::table('districts')->insert(['province_id'=>$pid,'name'=>$d]+$now);
        DB::table('stations')->insert(['district_id'=>1,'name'=>'Sample Secondary School']+$now);
        foreach (['Teacher','Senior Teacher','Head of Department','Deputy Head Teacher','Head Teacher','Standards Officer','Clerical Officer'] as $p)
            DB::table('positions')->insert(['title'=>$p]+$now);
        foreach (['TSS 1','TSS 2','TSS 3','TSS 4','TSS 5'] as $s)
            DB::table('salary_scales')->insert(['scale'=>$s]+$now);
        DB::table('users')->insert(['name'=>'HR Manager','email'=>'hr@moe.gov.zm','password'=>Hash::make('ChangeMe@123'),
            'role'=>'hr_manager','district_id'=>1]+$now);
    }
}
