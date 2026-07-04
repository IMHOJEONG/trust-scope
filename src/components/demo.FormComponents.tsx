import { useStore } from "@tanstack/react-form";
import type { ChangeEvent } from "react";

import { useFieldContext, useFormContext } from "#/hooks/demo.form-context";

export function SubscribeButton({ label }: { label: string }) {
	const form = useFormContext();
	return (
		<form.Subscribe selector={(state) => state.isSubmitting}>
			{(isSubmitting) => (
				<button type="submit" disabled={isSubmitting} className="demo-button">
					{label}
				</button>
			)}
		</form.Subscribe>
	);
}

function ErrorMessages({
	errors,
}: {
	errors: Array<string | { message: string }>;
}) {
	return (
		<>
			{errors.map((error) => (
				<div
					key={typeof error === "string" ? error : error.message}
					className="mt-1 text-sm font-semibold text-red-600"
				>
					{typeof error === "string" ? error : error.message}
				</div>
			))}
		</>
	);
}

export function TextField({
	label,
	placeholder,
}: {
	label: string;
	placeholder?: string;
}) {
	const field = useFieldContext<string>();
	const errors = useStore(field.store, (state) => state.meta.errors);

	return (
		<div>
			<label
				htmlFor={label}
				className="mb-2 block text-sm font-semibold text-[var(--sea-ink)]"
			>
				{label}
			</label>
			<input
				id={label}
				type="text"
				className="demo-input"
				value={field.state.value}
				placeholder={placeholder}
				onBlur={field.handleBlur}
				onChange={(e: ChangeEvent<HTMLInputElement>) =>
					field.handleChange(e.target.value)
				}
			/>
			{field.state.meta.isTouched && <ErrorMessages errors={errors} />}
		</div>
	);
}

export function TextArea({
	label,
	rows = 3,
}: {
	label: string;
	rows?: number;
}) {
	const field = useFieldContext<string>();
	const errors = useStore(field.store, (state) => state.meta.errors);

	return (
		<div>
			<label
				htmlFor={label}
				className="mb-2 block text-sm font-semibold text-[var(--sea-ink)]"
			>
				{label}
			</label>
			<textarea
				id={label}
				className="demo-input"
				value={field.state.value}
				onBlur={field.handleBlur}
				rows={rows}
				onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
					field.handleChange(e.target.value)
				}
			/>
			{field.state.meta.isTouched && <ErrorMessages errors={errors} />}
		</div>
	);
}

export function Select({
	label,
	values,
	placeholder,
}: {
	label: string;
	values: Array<{ label: string; value: string }>;
	placeholder?: string;
}) {
	const field = useFieldContext<string>();
	const errors = useStore(field.store, (state) => state.meta.errors);

	return (
		<div>
			<label
				htmlFor={label}
				className="mb-2 block text-sm font-semibold text-[var(--sea-ink)]"
			>
				{label}
			</label>
			<select
				id={label}
				name={field.name}
				className="demo-input"
				value={field.state.value}
				onBlur={field.handleBlur}
				onChange={(e: ChangeEvent<HTMLSelectElement>) =>
					field.handleChange(e.target.value)
				}
			>
				<option value="">{placeholder ?? `${label} 선택`}</option>
				{values.map((value) => (
					<option key={value.value} value={value.value}>
						{value.label}
					</option>
				))}
			</select>
			{field.state.meta.isTouched && <ErrorMessages errors={errors} />}
		</div>
	);
}

export function Slider({ label }: { label: string }) {
	const field = useFieldContext<number>();
	const errors = useStore(field.store, (state) => state.meta.errors);

	return (
		<div>
			<label
				htmlFor={label}
				className="mb-2 block text-sm font-semibold text-[var(--sea-ink)]"
			>
				{label}
			</label>
			<input
				id={label}
				type="range"
				min={0}
				max={100}
				className="w-full accent-primary"
				onBlur={field.handleBlur}
				value={field.state.value}
				onChange={(e: ChangeEvent<HTMLInputElement>) =>
					field.handleChange(Number(e.target.value))
				}
			/>
			{field.state.meta.isTouched && <ErrorMessages errors={errors} />}
		</div>
	);
}

export function Switch({ label }: { label: string }) {
	const field = useFieldContext<boolean>();
	const errors = useStore(field.store, (state) => state.meta.errors);

	return (
		<div>
			<div className="flex items-center gap-2">
				<input
					id={label}
					type="checkbox"
					className="h-4 w-4 accent-primary"
					onBlur={field.handleBlur}
					checked={field.state.value}
					onChange={(e: ChangeEvent<HTMLInputElement>) =>
						field.handleChange(e.target.checked)
					}
				/>
				<label htmlFor={label}>{label}</label>
			</div>
			{field.state.meta.isTouched && <ErrorMessages errors={errors} />}
		</div>
	);
}
