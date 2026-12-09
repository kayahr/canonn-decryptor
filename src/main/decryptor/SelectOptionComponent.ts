/*
 * Copyright (C) 2017 Klaus Reimer <k@ailis.de>
 * See LICENSE.md for licensing information.
 */

import { ChangeDetectionStrategy, Component } from "@angular/core";
import { FormsModule } from "@angular/forms";

import template from "../../../assets/decryptor/select-option.html";
import { LabelDirective } from "../ui/LabelDirective.ts";
import { NoUpdateOnEditDirective } from "../ui/NoUpdateOnEditDirective.ts";
import type { StringValue } from "../ui/StringValue.ts";
import type { SelectItem, SelectOption } from "./converters/options/SelectOption.ts";
import { OptionComponent } from "./OptionComponent.ts";

/**
 * Displays a decryptor select option.
 */
@Component({
    selector: "decryptor-select-option",
    imports: [
        FormsModule,
        NoUpdateOnEditDirective,
        LabelDirective
    ],
    changeDetection: ChangeDetectionStrategy.Eager,
    template
})
export class SelectOptionComponent extends OptionComponent<SelectOption> {
    /**
     * Returns the current option value.
     *
     * @returns The current option value.
     */
    public get value(): StringValue {
        return this.option.getValue(this.converter);
    }

    /**
     * Sets a new option value.
     *
     * @param value - The new option value to set.
     */
    public set value(value: StringValue) {
        this.option.setValue(this.converter, value.valueOf());
    }

    /**
     * Returns the selectable items.
     *
     * @returns The selectable items.
     */
    public get items(): readonly SelectItem[] {
        return this.option.getItems();
    }
}
