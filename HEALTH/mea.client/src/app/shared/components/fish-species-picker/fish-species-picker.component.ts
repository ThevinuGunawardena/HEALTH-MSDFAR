import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Select } from 'primeng/select';
import { FISH_SPECIES_CATALOG, FishSpeciesItem } from '@/shared/fish-species-catalog';

@Component({
    selector: 'app-fish-species-picker',
    standalone: true,
    imports: [CommonModule, FormsModule, Select],
    template: `
        <div class="fish-picker-wrap print-hide" [class.fish-picker-compact]="compact">
            <p-select
                [options]="speciesList"
                [(ngModel)]="selectedItem"
                [ngModelOptions]="{ standalone: true }"
                optionLabel="label"
                [filter]="true"
                filterBy="searchText"
                filterMatchMode="contains"
                [autofocusFilter]="true"
                [resetFilterOnHide]="true"
                [filterPlaceholder]="filterPlaceholder"
                [placeholder]="placeholder"
                [showClear]="true"
                [virtualScroll]="true"
                [virtualScrollItemSize]="44"
                scrollHeight="280px"
                emptyFilterMessage="No matching fish species found"
                [disabled]="disabled"
                appendTo="body"
                [style]="{ width: width }"
                [panelStyle]="{ minWidth: '420px', maxWidth: '560px' }"
                (onChange)="onSelectionChange($event.value)"
            >
                <ng-template let-item pTemplate="item">
                    <div class="flex flex-col py-0.5 leading-tight">
                        <div class="flex items-center justify-between gap-2">
                            <span class="font-semibold text-xs text-slate-800 truncate">
                                {{ item.commonName }}
                                <span *ngIf="item.sinhalaName" class="text-slate-500 font-normal">({{ item.sinhalaName }})</span>
                            </span>
                            <span *ngIf="item.hsCode" class="text-2xs font-mono px-1.5 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200 shrink-0">
                                {{ item.hsCode }}
                            </span>
                        </div>
                        <div class="text-2xs text-slate-600 italic truncate" *ngIf="item.scientificName">
                            {{ item.scientificName }}
                            <span *ngIf="item.category" class="not-italic text-slate-400 ml-1">· {{ item.category }}</span>
                        </div>
                    </div>
                </ng-template>
            </p-select>
        </div>
    `,
    styles: [
        `
            .fish-picker-wrap {
                display: inline-block;
                max-width: 100%;
            }
            .fish-picker-compact :host ::ng-deep .p-select,
            .fish-picker-compact ::ng-deep .p-select {
                font-size: 0.75rem;
            }
            @media print {
                .fish-picker-wrap {
                    display: none !important;
                }
            }
        `
    ]
})
export class FishSpeciesPickerComponent {
    readonly speciesList: FishSpeciesItem[] = FISH_SPECIES_CATALOG;

    @Input() placeholder = 'Select Fish / Species (Search by Name, Scientific Name, Sinhala, or HS Code)';
    @Input() filterPlaceholder = 'Search fish, scientific name, Sinhala name, or HS code...';
    @Input() width = '100%';
    @Input() compact = false;
    @Input() disabled = false;
    @Input() resetOnSelect = false;

    @Output() speciesSelected = new EventEmitter<FishSpeciesItem>();

    selectedItem: FishSpeciesItem | null = null;

    onSelectionChange(item: FishSpeciesItem | null): void {
        if (!item) return;
        this.speciesSelected.emit(item);
        if (this.resetOnSelect) {
            setTimeout(() => {
                this.selectedItem = null;
            }, 0);
        }
    }
}
