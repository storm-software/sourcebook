"use client";

import type { FieldLabelPlacement } from "../field";
import { getFieldLabelInset } from "../field";
import type { FormControlSize } from "@cyclone-ui/helpers";
import { getFormSizeToken, getSized } from "@cyclone-ui/helpers";
import { createStyledContext } from "@tamagui/core";
import type { RefObject } from "react";
import { createContext } from "react";
import type { SelectOptionEntry } from "./options";
import type { SelectContextProps } from "./types";

export interface SelectBehavior {
  /** The select's options (see `getSelectOptions`). */
  options: readonly SelectOptionEntry[];

  /**
   * Whether the text box is a text input whose text filters the options (in
   * a bottom sheet, the sheet's search input does).
   */
  searchable: boolean;

  /**
   * The text the menu's items are filtered by, while the user edits it
   * (`undefined` otherwise).
   */
  search?: string;
  setSearch?: (search: string) => void;

  /** A searchable select's text input. */
  inputRef?: RefObject<HTMLInputElement | null>;

  /** Called with a searchable select's text input's text as it is edited. */
  onTextBoxInput?: (text: string) => void;

  /**
   * Called as a searchable select's text input gains and loses focus, with
   * the element focus moves to.
   */
  onTextBoxFocusChange?: (focused: boolean, next?: Element | null) => void;

  /** Whether the last characters typed on the select matched no option. */
  invalid: boolean;

  /**
   * Called with the `key` of each key pressed in the text box; returns
   * whether the select handled it.
   */
  onTextBoxKey?: (key: string) => boolean;
}

// A plain context: a styled context gives function values random identity
// keys and treats every key as a frame prop.
export const SelectBehaviorContext = createContext<SelectBehavior>({
  options: [],
  searchable: false,
  invalid: false
});

export const SelectContext = createStyledContext<
  SelectContextProps,
  | "size"
  | "circular"
  | "disabled"
  | "focused"
  | "hasValidationMessage"
  | "variant"
>(
  {
    size: "md",
    circular: false,
    disabled: false,
    focused: false,
    hasValidationMessage: false,
    variant: "outlined"
  } as SelectContextProps,
  {
    keys: [
      "size",
      "circular",
      "disabled",
      "focused",
      "hasValidationMessage",
      "variant"
    ]
  }
);

export const getSelectSize = (
  val: FormControlSize | undefined,
  {
    labelPlacement,
    circular
  }: {
    labelPlacement?: FieldLabelPlacement | null;
    circular?: boolean | null;
  } = {}
) => {
  if (!val) {
    return;
  }

  const size = getFormSizeToken(val);
  const height = labelPlacement
    ? getSized(size) + getFieldLabelInset(labelPlacement, val)
    : size;

  return {
    height,
    minHeight: height,
    borderRadius: circular ? 100_000 : "control"
  };
};

export const getSelectVisualFocus = (
  focused: boolean | undefined,
  open: boolean
) => Boolean(focused) || open;

export { getContextMenuSize as getSelectContentSize } from "../context-menu/utilities";
