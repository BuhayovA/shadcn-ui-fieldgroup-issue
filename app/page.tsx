"use client";

import { FieldGroup, FieldSet } from "@/components/ui/field";

const TestUIPage = () => (
	<form>
		<FieldSet>
			<FieldGroup>
				<p className="bg-red-500">Hello</p>
			</FieldGroup>

			<div className="grid grid-cols-2 sm:flex"></div>
		</FieldSet>
	</form>
);

export default TestUIPage;
