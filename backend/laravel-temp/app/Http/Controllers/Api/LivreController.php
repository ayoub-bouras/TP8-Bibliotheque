<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\PatchLivreRequest;
use App\Http\Requests\StoreLivreRequest;
use App\Http\Requests\UpdateLivreRequest;
use App\Http\Resources\LivreResource;
use App\Models\Livre;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class LivreController extends Controller
{
    public function index(): AnonymousResourceCollection
    {
        return LivreResource::collection(Livre::query()->orderBy('id')->get());
    }

    public function show(Livre $livre): LivreResource
    {
        return new LivreResource($livre);
    }

    public function store(StoreLivreRequest $request): JsonResponse
    {
        $livre = Livre::create($request->validated());

        return (new LivreResource($livre))
            ->response()
            ->setStatusCode(201);
    }

    // PUT : remplacement complet, les quatre champs sont obligatoires.
    public function update(UpdateLivreRequest $request, Livre $livre): LivreResource
    {
        $livre->update($request->validated());

        return new LivreResource($livre->refresh());
    }

    // PATCH : seuls les champs transmis sont modifiés.
    public function partialUpdate(PatchLivreRequest $request, Livre $livre): LivreResource
    {
        $livre->update($request->validated());

        return new LivreResource($livre->refresh());
    }

    public function destroy(Livre $livre): JsonResponse
    {
        $livre->delete();

        return response()->json([
            'message' => 'Livre supprimé avec succès.',
        ], 200);
    }
}
