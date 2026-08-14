<script lang="ts">
  import type { LabId } from "../../lib/curriculum";
  import NumberLine from "./NumberLine.svelte";
  import LinearStudio from "./LinearStudio.svelte";
  import QuadraticStudio from "./QuadraticStudio.svelte";
  import ComplexPlane from "./ComplexPlane.svelte";
  import FunctionPlot from "./FunctionPlot.svelte";
  import PolynomialStudio from "./PolynomialStudio.svelte";
  import RationalStudio from "./RationalStudio.svelte";
  import ExpLogStudio from "./ExpLogStudio.svelte";
  import TransformStudio from "./TransformStudio.svelte";
  import ConicStudio from "./ConicStudio.svelte";
  import PiecewiseStudio from "./PiecewiseStudio.svelte";

  let { id }: { id: LabId } = $props();
</script>

{#if id === "number-line"}
  <NumberLine />
{:else if id === "linear"}
  <LinearStudio />
{:else if id === "quadratic"}
  <QuadraticStudio />
{:else if id === "complex"}
  <ComplexPlane />
{:else if id === "function"}
  <FunctionPlot />
{:else if id === "polynomial"}
  <PolynomialStudio />
{:else if id === "rational"}
  <RationalStudio />
{:else if id === "explog"}
  <ExpLogStudio />
{:else if id === "transform"}
  <TransformStudio />
{:else if id === "piecewise"}
  <PiecewiseStudio />
{:else}
  <ConicStudio />
{/if}
