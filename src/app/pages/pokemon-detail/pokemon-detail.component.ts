import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { PokemonService } from '../../services/pokemon.service';

@Component({
  selector: 'app-pokemon-detail',
  imports: [CommonModule, RouterModule],
  templateUrl: './pokemon-detail.component.html',
  styleUrl: './pokemon-detail.component.css'
})
export class PokemonDetailComponent implements OnInit {
  pokemon: any = null;
  loading = false;

  constructor(private route: ActivatedRoute, private pokemonService: PokemonService) { }

  ngOnInit(): void {
    const name = this.route.snapshot.paramMap.get('name')!;
    if (name) this.fetch(name);
  }

  fetch(name: string) {
    this.loading = true;
    this.pokemonService.getPokemon(name).subscribe({
      next: (data) => {
        this.pokemon = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading pokemon', err);
        this.loading = false;
      }
    });
  }

  back() {
    history.back();
  }
}
