import {
    Component,
    ElementRef,
    EventEmitter,
    forwardRef,
    HostListener,
    Input,
    Output,
    ViewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { FISH_SPECIES_CATALOG, FishSpeciesItem, formatFishAttachmentName } from '@/shared/fish-species-catalog';

@Component({
    selector: 'app-fish-product-input',
    standalone: true,
    imports: [CommonModule],
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => FishProductInputComponent),
            multi: true
        }
    ],
    template: `
        <div class="fpi-wrapper" #wrapperRef>
            <!-- Formatted rich display (italicizes scientific names on screen & print) -->
            <div
                *ngIf="value.trim().length > 0"
                [class]="'fpi-display ' + inputClass"
                [class.fpi-display-hidden]="isEditing"
                [class.fpi-display-readonly]="disabled"
                (click)="enterEditMode(false)"
                [title]="disabled ? '' : 'Click to edit or search fish list'"
            >
                <ng-container *ngFor="let part of formattedParts">
                    <em *ngIf="part.italic" class="fpi-sci">{{ part.text }}</em>
                    <span *ngIf="!part.italic">{{ part.text }}</span>
                </ng-container>
            </div>

            <!-- Editable text input (shown when typing or when empty) -->
            <input
                #inputRef
                type="text"
                [value]="value"
                [placeholder]="placeholder"
                [disabled]="disabled"
                [class]="'fpi-input ' + inputClass"
                [class.fpi-input-hidden]="showFormattedDisplay"
                autocomplete="off"
                (focus)="onFocus()"
                (blur)="onBlur()"
                (input)="onInput($event)"
                (keydown)="onKeyDown($event)"
            />
            <button
                *ngIf="!disabled"
                type="button"
                class="fpi-toggle-btn print-hide"
                tabindex="-1"
                title="Search Fish List"
                (mousedown)="onToggleMouseDown($event)"
            >
                <i class="pi pi-chevron-down"></i>
            </button>

            <div
                *ngIf="isOpen && !disabled"
                class="fpi-dropdown print-hide"
                [ngStyle]="dropdownStyle"
                (mousedown)="$event.preventDefault()"
            >
                <div class="fpi-search-header">
                    <i class="pi pi-search fpi-search-icon"></i>
                    <input
                        #searchRef
                        type="text"
                        class="fpi-search-box"
                        [value]="searchQuery"
                        placeholder="Search fish, scientific name, Sinhala name, or HS code..."
                        autocomplete="off"
                        (input)="onSearchInput($event)"
                        (keydown)="onKeyDown($event)"
                    />
                    <span class="fpi-count">{{ filteredItems.length }}</span>
                </div>

                <div class="fpi-list">
                    <div
                        *ngFor="let item of visibleItems; let idx = index"
                        class="fpi-option"
                        [class.fpi-option-active]="idx === activeIndex"
                        (mouseenter)="activeIndex = idx"
                        (click)="selectItem(item)"
                    >
                        <div class="fpi-opt-top">
                            <span class="fpi-opt-common">
                                {{ item.commonName }}
                                <span *ngIf="item.sinhalaName" class="fpi-opt-sinhala">({{ item.sinhalaName }})</span>
                            </span>
                            <span *ngIf="item.hsCode" class="fpi-opt-hs">{{ item.hsCode }}</span>
                        </div>
                        <div class="fpi-opt-sub" *ngIf="item.scientificName">
                            <em>{{ item.scientificName }}</em>
                            <span *ngIf="item.category" class="fpi-opt-cat">· {{ item.category }}</span>
                        </div>
                    </div>

                    <div *ngIf="filteredItems.length === 0" class="fpi-empty">
                        No matching fish found — you can type a custom product name directly.
                    </div>
                    <div *ngIf="filteredItems.length > maxVisible" class="fpi-more">
                        Showing top {{ maxVisible }} of {{ filteredItems.length }} matches — type to narrow down.
                    </div>
                </div>
            </div>
        </div>
    `,
    styles: [
        `
            :host {
                display: block;
                width: 100%;
            }
            .fpi-wrapper {
                position: relative;
                display: flex;
                align-items: center;
                width: 100%;
            }
            .fpi-display {
                width: 100%;
                min-width: 0;
                min-height: 1.35em;
                font-family: inherit;
                font-size: inherit;
                color: inherit;
                padding: 1px 20px 1px 2px;
                box-sizing: border-box;
                line-height: 1.3;
                white-space: normal;
                word-break: break-word;
                cursor: text;
            }
            .fpi-display-hidden {
                display: none !important;
            }
            .fpi-display-readonly {
                cursor: default;
                padding-right: 2px;
            }
            .fpi-sci {
                font-style: italic !important;
                text-transform: none !important;
            }
            .fpi-input {
                width: 100%;
                min-width: 0;
                border: none;
                background: transparent;
                outline: none;
                font-family: inherit;
                font-size: inherit;
                color: inherit;
                padding: 1px 18px 1px 2px;
                box-sizing: border-box;
            }
            .fpi-input-hidden {
                display: none !important;
            }
            .fpi-input:focus {
                background: rgba(239, 246, 255, 0.75);
                border-radius: 2px;
            }
            .fpi-toggle-btn {
                position: absolute;
                right: 1px;
                top: 50%;
                transform: translateY(-50%);
                width: 16px;
                height: 16px;
                border: none;
                background: transparent;
                color: #64748b;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 0;
                font-size: 9px;
                border-radius: 2px;
            }
            .fpi-toggle-btn:hover {
                background: #e2e8f0;
                color: #1e293b;
            }
            .fpi-dropdown {
                position: fixed;
                z-index: 99999;
                background: #ffffff;
                border: 1px solid #cbd5e1;
                border-radius: 6px;
                box-shadow: 0 10px 25px rgba(15, 23, 42, 0.18);
                display: flex;
                flex-direction: column;
                overflow: hidden;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
                font-style: normal !important;
                text-transform: none !important;
                text-align: left !important;
            }
            .fpi-search-header {
                display: flex;
                align-items: center;
                gap: 6px;
                padding: 6px 8px;
                border-bottom: 1px solid #e2e8f0;
                background: #f8fafc;
            }
            .fpi-search-icon {
                font-size: 11px;
                color: #64748b;
                flex-shrink: 0;
            }
            .fpi-search-box {
                flex: 1;
                min-width: 0;
                border: 1px solid #cbd5e1;
                border-radius: 4px;
                padding: 4px 8px;
                font-size: 12px;
                outline: none;
                background: #fff;
                color: #0f172a;
                font-family: inherit !important;
                font-style: normal !important;
            }
            .fpi-search-box:focus {
                border-color: #2563eb;
                box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.15);
            }
            .fpi-count {
                font-size: 10px;
                font-weight: 600;
                color: #475569;
                background: #e2e8f0;
                padding: 2px 6px;
                border-radius: 999px;
                flex-shrink: 0;
            }
            .fpi-list {
                max-height: 250px;
                overflow-y: auto;
            }
            .fpi-option {
                padding: 6px 10px;
                cursor: pointer;
                border-bottom: 1px solid #f1f5f9;
                transition: background 0.08s ease;
            }
            .fpi-option:hover,
            .fpi-option-active {
                background: #eff6ff;
            }
            .fpi-opt-top {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
            }
            .fpi-opt-common {
                font-size: 12px;
                font-weight: 600;
                color: #0f172a;
                line-height: 1.25;
            }
            .fpi-opt-sinhala {
                font-weight: 400;
                color: #64748b;
            }
            .fpi-opt-hs {
                font-size: 10px;
                font-family: ui-monospace, SFMono-Regular, Menlo, monospace !important;
                font-weight: 600;
                background: #dbeafe;
                color: #1e40af;
                padding: 1px 5px;
                border-radius: 3px;
                flex-shrink: 0;
            }
            .fpi-opt-sub {
                font-size: 11px;
                color: #475569;
                margin-top: 1px;
                line-height: 1.2;
            }
            .fpi-opt-cat {
                font-style: normal;
                color: #94a3b8;
                margin-left: 4px;
            }
            .fpi-empty {
                padding: 12px;
                font-size: 12px;
                color: #64748b;
                text-align: center;
            }
            .fpi-more {
                padding: 6px 10px;
                font-size: 11px;
                color: #64748b;
                background: #f8fafc;
                text-align: center;
                border-top: 1px solid #e2e8f0;
            }
            @media print {
                .fpi-display,
                .fpi-display-hidden {
                    display: block !important;
                    padding-right: 2px !important;
                }
                .fpi-input {
                    display: none !important;
                }
                .fpi-toggle-btn,
                .fpi-dropdown {
                    display: none !important;
                }
            }
        `
    ]
})
export class FishProductInputComponent implements ControlValueAccessor {
    @ViewChild('wrapperRef') wrapperRef!: ElementRef<HTMLElement>;
    @ViewChild('inputRef') inputRef!: ElementRef<HTMLInputElement>;
    @ViewChild('searchRef') searchRef?: ElementRef<HTMLInputElement>;

    @Input() placeholder = 'Product description';
    @Input() inputClass = '';
    @Input() valueFormat: 'attachment' | 'scientific' | 'common' = 'attachment';

    @Output() speciesSelected = new EventEmitter<FishSpeciesItem>();

    value = '';
    disabled = false;
    isOpen = false;
    isEditing = false;
    searchQuery = '';
    activeIndex = 0;
    readonly maxVisible = 60;
    filteredItems: FishSpeciesItem[] = FISH_SPECIES_CATALOG;
    dropdownStyle: Record<string, string> = {};

    private onChange: (val: string) => void = () => {};
    private onTouched: () => void = () => {};

    get showFormattedDisplay(): boolean {
        return !this.isEditing && this.value.trim().length > 0;
    }

    get formattedParts(): Array<{ text: string; italic: boolean }> {
        const text = this.value || '';
        if (!text) return [];

        if (this.valueFormat === 'scientific') {
            return [{ text, italic: true }];
        }

        // Split text so any parenthesized scientific name like "(Epinephelus malabaricus)"
        // renders with the scientific name italicized while keeping parentheses crisp.
        const parts: Array<{ text: string; italic: boolean }> = [];
        const regex = /(\()([^()]+)(\))/g;
        let lastIdx = 0;
        let match: RegExpExecArray | null;

        while ((match = regex.exec(text)) !== null) {
            if (match.index > lastIdx) {
                parts.push({ text: text.slice(lastIdx, match.index), italic: false });
            }
            parts.push({ text: match[1], italic: false });
            parts.push({ text: match[2], italic: true });
            parts.push({ text: match[3], italic: false });
            lastIdx = regex.lastIndex;
        }

        if (lastIdx < text.length) {
            parts.push({ text: text.slice(lastIdx), italic: false });
        }

        return parts;
    }

    get visibleItems(): FishSpeciesItem[] {
        return this.filteredItems.slice(0, this.maxVisible);
    }

    writeValue(val: any): void {
        this.value = val != null ? String(val) : '';
    }

    registerOnChange(fn: (val: string) => void): void {
        this.onChange = fn;
    }

    registerOnTouched(fn: () => void): void {
        this.onTouched = fn;
    }

    setDisabledState(isDisabled: boolean): void {
        this.disabled = isDisabled;
        if (isDisabled) {
            this.isOpen = false;
            this.isEditing = false;
        }
    }

    enterEditMode(focusSearch: boolean): void {
        if (this.disabled) return;
        this.isEditing = true;
        this.openDropdown(focusSearch);
        if (!focusSearch) {
            setTimeout(() => this.inputRef?.nativeElement?.focus(), 0);
        }
    }

    onFocus(): void {
        if (this.disabled) return;
        this.isEditing = true;
        this.openDropdown(false);
    }

    onBlur(): void {
        setTimeout(() => {
            if (!this.isOpen) {
                this.isEditing = false;
                this.onTouched();
            }
        }, 120);
    }

    onToggleMouseDown(event: MouseEvent): void {
        event.preventDefault();
        if (this.disabled) return;
        if (this.isOpen) {
            this.closeDropdown();
        } else {
            this.enterEditMode(true);
        }
    }

    onInput(event: Event): void {
        const val = (event.target as HTMLInputElement).value;
        this.value = val;
        this.onChange(val);
        this.searchQuery = val;
        this.applyFilter(val);
        if (!this.isOpen) {
            this.openDropdown(false);
        } else {
            this.updatePosition();
        }
    }

    onSearchInput(event: Event): void {
        const q = (event.target as HTMLInputElement).value;
        this.searchQuery = q;
        this.applyFilter(q);
    }

    onKeyDown(event: KeyboardEvent): void {
        if (!this.isOpen) {
            if (event.key === 'ArrowDown') {
                event.preventDefault();
                this.openDropdown(false);
            }
            return;
        }

        const visible = this.visibleItems;
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            this.activeIndex = Math.min(this.activeIndex + 1, Math.max(visible.length - 1, 0));
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            this.activeIndex = Math.max(this.activeIndex - 1, 0);
        } else if (event.key === 'Enter') {
            if (visible.length > 0 && this.activeIndex >= 0 && this.activeIndex < visible.length) {
                event.preventDefault();
                this.selectItem(visible[this.activeIndex]);
            }
        } else if (event.key === 'Escape') {
            event.preventDefault();
            this.closeDropdown();
        }
    }

    selectItem(item: FishSpeciesItem): void {
        let formatted = '';
        if (this.valueFormat === 'scientific') {
            formatted = item.scientificName || item.commonName;
        } else if (this.valueFormat === 'common') {
            formatted = item.commonName || item.scientificName;
        } else {
            formatted = formatFishAttachmentName(item);
        }

        this.value = formatted;
        this.onChange(formatted);
        this.onTouched();
        this.speciesSelected.emit(item);
        this.closeDropdown();
    }

    private openDropdown(focusSearch: boolean): void {
        this.isOpen = true;
        this.searchQuery = '';
        this.applyFilter('');
        this.updatePosition();
        if (focusSearch) {
            setTimeout(() => this.searchRef?.nativeElement?.focus(), 0);
        }
    }

    private closeDropdown(): void {
        this.isOpen = false;
        this.isEditing = false;
        this.onTouched();
    }

    private applyFilter(query: string): void {
        const q = (query || '').trim().toLowerCase();
        if (!q) {
            this.filteredItems = FISH_SPECIES_CATALOG;
        } else {
            const tokens = q.split(/\s+/).filter(Boolean);
            this.filteredItems = FISH_SPECIES_CATALOG.filter((item) => {
                const hay = item.searchText.toLowerCase();
                return tokens.every((t) => hay.includes(t));
            });
        }
        this.activeIndex = 0;
    }

    private updatePosition(): void {
        if (!this.wrapperRef?.nativeElement) return;
        const rect = this.wrapperRef.nativeElement.getBoundingClientRect();
        const dropdownWidth = Math.max(rect.width, 380);
        const dropdownHeight = 300;
        const viewportH = window.innerHeight;
        const viewportW = window.innerWidth;

        const spaceBelow = viewportH - rect.bottom;
        const openUp = spaceBelow < dropdownHeight && rect.top > spaceBelow;

        const left = Math.min(Math.max(8, rect.left), Math.max(8, viewportW - dropdownWidth - 8));
        const top = openUp ? Math.max(8, rect.top - dropdownHeight - 4) : rect.bottom + 2;

        this.dropdownStyle = {
            left: `${left}px`,
            top: `${top}px`,
            width: `${Math.min(dropdownWidth, viewportW - 16)}px`
        };
    }

    @HostListener('document:mousedown', ['$event'])
    onDocumentMouseDown(event: MouseEvent): void {
        if (!this.isOpen) return;
        const target = event.target as Node | null;
        if (target && this.wrapperRef?.nativeElement?.contains(target)) {
            return;
        }
        this.closeDropdown();
    }

    @HostListener('window:scroll')
    @HostListener('window:resize')
    onViewportChange(): void {
        if (this.isOpen) {
            this.updatePosition();
        }
    }
}
