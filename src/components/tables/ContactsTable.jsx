export default function ContactsTable({ contacts, onDelete }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/70 bg-white shadow-soft">
      <table className="w-full text-sm">
        {/* Header */}
        <thead className="bg-slate-50 text-left">
          <tr>
            <th className="px-6 py-4 font-semibold text-slate-600">Label</th>
            <th className="px-6 py-4 font-semibold text-slate-600">Value</th>
            <th className="px-6 py-4 font-semibold text-slate-600">Link</th>
            <th className="px-6 py-4 font-semibold text-slate-600 text-right">
              Action
            </th>
          </tr>
        </thead>

        {/* Body */}
        <tbody className="divide-y divide-slate-100">
          {contacts.map((c) => (
            <tr
              key={c._id}
              className="group transition hover:bg-slate-50"
            >
              {/* Label */}
              <td className="px-6 py-4 font-medium text-slate-900">
                {c.label}
              </td>

              {/* Value */}
              <td className="px-6 py-4 text-slate-600 break-all">
                {c.value}
              </td>

              {/* Href */}
              <td className="px-6 py-4">
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline break-all"
                >
                  Open
                </a>
              </td>

              {/* Action */}
              <td className="px-6 py-4 text-right">
                <button
                  onClick={() => onDelete(c)}
                  className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-100"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Empty fallback */}
      {!contacts.length && (
        <div className="p-6 text-center text-sm text-slate-500">
          No contacts found.
        </div>
      )}
    </div>
  );
}