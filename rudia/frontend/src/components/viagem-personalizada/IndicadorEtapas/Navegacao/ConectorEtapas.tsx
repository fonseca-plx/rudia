"use client";

import { CLASSES_LINHA, type LinhaStatus } from "../ProgressoUtils";

type ConectorEtapasProps = {
	status: LinhaStatus;
};

export default function ConectorEtapas({ status }: ConectorEtapasProps) {
	return <div className={CLASSES_LINHA[status]} />;
}
