// src/pages/CollectionsPage.js
import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import ProductFilterBar from "../components/ProductFilterBar";
import FilteredProductGrid from "../components/FilteredProductGrid";
import CollectionsHub from "../components/CollectionsHub";
import Seo from "../components/Seo";
import Layout from "../layout/Layout";
import catalog from "../data/catalog";
import { CATEGORY_CONTENT } from "../seo/siteSeo";
import flattenCategoryProducts from "../utils/flattenCategoryProducts";
import {
  computeAvailableFilterOptions,
  filterProductsByAttributes,
  parseFilterParam,
} from "../utils/productFilters";

const CATEGORIES = [
  { slug: "noivas", label: "Noivas", activeBorderClass: "border-noivas" },
  { slug: "ternos", label: "Ternos", activeBorderClass: "border-ternos" },
  { slug: "festa", label: "Vestidos de Festa", activeBorderClass: "border-festa" },
];

const CollectionsPage = ({ category }) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedColors = useMemo(() => parseFilterParam(searchParams.get("cor")), [searchParams]);
  const selectedModels = useMemo(() => parseFilterParam(searchParams.get("modelo")), [searchParams]);
  const codeQuery = searchParams.get("codigo") ?? "";

  const categoryProducts = useMemo(
    () => (category ? flattenCategoryProducts(catalog, category) : []),
    [category]
  );
  const filterOptions = useMemo(() => computeAvailableFilterOptions(categoryProducts), [categoryProducts]);
  const filteredProducts = useMemo(
    () => filterProductsByAttributes(categoryProducts, { colors: selectedColors, models: selectedModels, code: codeQuery }),
    [categoryProducts, selectedColors, selectedModels, codeQuery]
  );

  const hasActiveFilter =
    selectedColors.length > 0 || selectedModels.length > 0 || codeQuery.trim() !== "";

  const toggleParam = (paramName, value, selectedValues) => {
    const next = selectedValues.includes(value)
      ? selectedValues.filter((item) => item !== value)
      : [...selectedValues, value];

    const nextParams = new URLSearchParams(searchParams);
    if (next.length > 0) {
      nextParams.set(paramName, next.join(","));
    } else {
      nextParams.delete(paramName);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleCodeChange = (value) => {
    const nextParams = new URLSearchParams(searchParams);
    if (value.trim()) {
      nextParams.set("codigo", value);
    } else {
      nextParams.delete("codigo");
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleClearFilters = () => setSearchParams({}, { replace: true });

  if (!category) {
    return (
      <Layout>
        <Seo path="/collections" />

        <CollectionsHub />
      </Layout>
    );
  }

  const content = CATEGORY_CONTENT[category];

  return (
    <Layout>
      <Seo path={`/collections/${category}`} />

      <nav
        className="mx-auto flex max-w-6xl justify-center gap-6 border-b border-hairline px-4 pt-16 sm:px-6"
        aria-label="Categorias"
      >
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.slug}
            to={`/collections/${cat.slug}`}
            className={`border-b-2 py-2 font-label text-xs uppercase tracking-wide transition-colors ${
              category === cat.slug
                ? `${cat.activeBorderClass} text-ink`
                : "border-transparent text-ink/70 hover:text-ink"
            }`}
          >
            {cat.label}
          </Link>
        ))}
      </nav>

      <header className="mx-auto max-w-3xl px-4 pt-10 text-center sm:px-6">
        <h1 className="font-display text-2xl font-medium text-ink sm:text-3xl">{content.heading}</h1>
        <p className="mt-3 font-body text-sm text-ink/70 sm:text-base">{content.intro}</p>
      </header>

      <ProductFilterBar
        colorOptions={filterOptions.colors}
        modelOptions={filterOptions.models}
        selectedColors={selectedColors}
        selectedModels={selectedModels}
        onToggleColor={(color) => toggleParam("cor", color, selectedColors)}
        onToggleModel={(model) => toggleParam("modelo", model, selectedModels)}
        onClear={handleClearFilters}
        codeValue={codeQuery}
        onCodeChange={categoryProducts.some((product) => product.code) ? handleCodeChange : undefined}
      />

      <FilteredProductGrid
        products={filteredProducts}
        onClearFilters={handleClearFilters}
        hasActiveFilter={hasActiveFilter}
      />
    </Layout>
  );
};

export default CollectionsPage;
