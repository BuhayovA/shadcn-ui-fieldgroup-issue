"use client";

import { FieldGroup, FieldSet } from "@/components/ui/field";

const TestUIPage = () => (
	<form>
		<FieldSet>
			<FieldGroup>
				<p className="bg-red-500">Hello</p>
			</FieldGroup>

			{/* reproducible */}
			<div className="grid sm:flex"></div>

			{/* non reproducible */}
			{/* <div className="grid"></div>
			<div className="flex"></div> */}
		</FieldSet>
	</form>
);

export default TestUIPage;
