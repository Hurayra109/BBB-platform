import SubmitButton from "@/components/ui/SubmitButton";
function getLabel(item) {
  return (
    item.name ||
    item.category_name ||
    item.state_name ||
    item.city_name ||
    item.title ||
    "Untitled"
  );
}

export default function BusinessProfileForm({
  business,
  filters,
  action,
  submitLabel,
}) {
  return (
    <form action={action} className="space-y-6">
      {business?.id ? (
        <input type="hidden" name="business_id" value={business.id} />
      ) : null}

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="text-sm font-bold text-slate-700">
            Business name
          </label>

          <input
            name="business_name"
            required
            defaultValue={business?.business_name || ""}
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
          />
        </div>

        <div>
          <label className="text-sm font-bold text-slate-700">
            Legal name
          </label>

          <input
            name="legal_name"
            defaultValue={business?.legal_name || ""}
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-bold text-slate-700">
          Public slug
        </label>

        <input
          name="slug"
          defaultValue={business?.slug || ""}
          placeholder="auto-created from business name if blank"
          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
        />

        <p className="mt-2 text-xs text-slate-500">
          Used for public URL: /business/your-business-slug
        </p>
      </div>

      <div>
        <label className="text-sm font-bold text-slate-700">
          Short description
        </label>

        <input
          name="short_description"
          defaultValue={business?.short_description || ""}
          placeholder="Short public summary"
          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
        />
      </div>

      <div>
        <label className="text-sm font-bold text-slate-700">
          Full description
        </label>

        <textarea
          name="description"
          rows={5}
          defaultValue={business?.description || ""}
          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
        />
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div>
          <label className="text-sm font-bold text-slate-700">
            Category
          </label>

          <select
            name="category_id"
            defaultValue={business?.category_id || ""}
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
          >
            <option value="">Select category</option>

            {filters.categories.map((item) => (
              <option key={item.id} value={item.id}>
                {getLabel(item)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm font-bold text-slate-700">
            State
          </label>

          <select
            name="state_id"
            defaultValue={business?.state_id || ""}
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
          >
            <option value="">Select state</option>

            {filters.states.map((item) => (
              <option key={item.id} value={item.id}>
                {getLabel(item)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm font-bold text-slate-700">
            City
          </label>

          <select
            name="city_id"
            defaultValue={business?.city_id || ""}
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
          >
            <option value="">Select city</option>

            {filters.cities.map((item) => (
              <option key={item.id} value={item.id}>
                {getLabel(item)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="text-sm font-bold text-slate-700">
            Address line 1
          </label>

          <input
            name="address_line_1"
            defaultValue={business?.address_line_1 || ""}
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
          />
        </div>

        <div>
          <label className="text-sm font-bold text-slate-700">
            Address line 2
          </label>

          <input
            name="address_line_2"
            defaultValue={business?.address_line_2 || ""}
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
          />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div>
          <label className="text-sm font-bold text-slate-700">
            Zip code
          </label>

          <input
            name="zip_code"
            defaultValue={business?.zip_code || ""}
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
          />
        </div>

        <div>
          <label className="text-sm font-bold text-slate-700">
            Phone
          </label>

          <input
            name="phone"
            defaultValue={business?.phone || ""}
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
          />
        </div>

        <div>
          <label className="text-sm font-bold text-slate-700">
            Email
          </label>

          <input
            name="email"
            type="email"
            defaultValue={business?.email || ""}
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
          />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div>
          <label className="text-sm font-bold text-slate-700">
            Website URL
          </label>

          <input
            name="website_url"
            defaultValue={business?.website_url || ""}
            placeholder="https://example.com"
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
          />
        </div>

        <div>
          <label className="text-sm font-bold text-slate-700">
            Years in business
          </label>

          <input
            name="years_in_business"
            type="number"
            min="0"
            defaultValue={business?.years_in_business || ""}
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
          />
        </div>

        <div>
  <label className="text-sm font-bold text-slate-700">
    Entity type
  </label>

  <select
    name="entity_type"
    defaultValue={business?.entity_type || ""}
    className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-700"
  >
    <option value="">Use database default / not selected</option>
    <option value="sole_proprietorship">Sole Proprietorship</option>
    <option value="partnership">Partnership</option>
    <option value="llc">LLC</option>
    <option value="corporation">Corporation</option>
    <option value="nonprofit">Nonprofit</option>
    <option value="other">Other</option>
  </select>

  <p className="mt-2 text-xs text-slate-500">
    Use only values allowed by the database enum.
  </p>
</div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="text-sm font-bold text-slate-700">
            Logo image
          </label>

          <input
            name="logo"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-700"
          />
        </div>

        <div>
          <label className="text-sm font-bold text-slate-700">
            Cover image
          </label>

          <input
            name="cover"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-700"
          />
        </div>
      </div>

      <SubmitButton
  pendingText="Saving business profile..."
  className="w-full rounded-xl bg-blue-700 px-5 py-4 font-bold text-white hover:bg-blue-800"
>
  {submitLabel}
</SubmitButton>
    </form>
  );
}