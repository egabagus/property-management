<?php

namespace App\Http\Controllers;

use App\Models\Developer;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DeveloperController extends Controller
{
    public function index()
    {
        return Inertia::render('developer/developer');
    }

    public function data(Request $request)
    {
        $query = Developer::query();

        if ($search = $request->search) {
            $query->where('name', 'like', "%$search%");
        }

        if ($request->sort_by && $request->sort_order) {
            $query->orderBy($request->sort_by, $request->sort_order);
        }

        return response()->json(
            $query->paginate($request->per_page ?? 10)
        );
    }
}
