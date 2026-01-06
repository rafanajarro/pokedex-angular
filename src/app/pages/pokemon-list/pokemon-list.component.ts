import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { PokemonService } from '../../services/pokemon.service';

@Component({
  selector: 'app-pokemon-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './pokemon-list.component.html',
  styleUrl: './pokemon-list.component.css'
})
export class PokemonListComponent implements OnInit {
  pokemons: any[] = [];
  filtered: any[] = [];
  search = '';
  limit = 24;
  offset = 0;
  totalCount = 0;
  loading = false;

  constructor(private pokemonService: PokemonService) { }

  ngOnInit(): void {
    this.loadPage();
  }

  loadPage() {
    this.loading = true;
    this.pokemonService.getPokemons(this.limit, this.offset).subscribe({
      next: (data: any) => {
        this.totalCount = data.count;
        this.pokemons = data.results;
        this.applyFilter();
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching pokemons', err);
        this.loading = false;
      }
    });
  }

  applyFilter() {
    const q = this.search.trim().toLowerCase();
    if (!q) {
      this.filtered = this.pokemons;
    } else {
      this.filtered = this.pokemons.filter(p => p.name.includes(q));
    }
  }

  onSearchChange() {
    this.applyFilter();
  }

  getPokemonId(url: string) {
    return url.split('/').filter(Boolean).pop();
  }

  prevPage() {
    if (this.offset === 0) return;
    this.offset = Math.max(0, this.offset - this.limit);
    this.loadPage();
  }

  nextPage() {
    if (this.offset + this.limit >= this.totalCount) return;
    this.offset = this.offset + this.limit;
    this.loadPage();
  }

  showingText() {
    const from = this.offset + 1;
    const to = Math.min(this.offset + this.limit, this.totalCount || (this.offset + this.filtered.length));
    return `${from} - ${to} de ${this.totalCount || '??'}`;
  }
}
