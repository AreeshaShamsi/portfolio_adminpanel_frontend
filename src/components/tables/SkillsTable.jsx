import Button from "../Button.jsx";
import Table from "../Table.jsx";

const columns = [
  { key: "name", label: "Skill" },
  { key: "level", label: "Level" },
  { key: "points", label: "Points" },
  { key: "actions", label: "Actions" }
];

export default function SkillsTable({ skills, onEdit, onDelete }) {
  return (
    <Table columns={columns}>
      {skills.map((skill, index) => (
        <tr key={skill._id || skill.id || `skill-${index}`} className="text-sm text-slate-700 hover:bg-slate-50">
          <td className="px-6 py-4">
            <p className="font-semibold text-slate-900">{skill.name || skill.title || "-"}</p>
            <p className="text-xs text-slate-500">Order: {skill.order ?? index + 1}</p>
          </td>
          <td className="px-6 py-4 text-slate-600">{skill.level ?? "-"}</td>
          <td className="px-6 py-4">
            <div className="flex flex-wrap gap-1">
              {(skill.points || []).slice(0, 3).map((point, pointIndex) => (
                <span
                  key={`${skill._id || skill.id || index}-point-${pointIndex}`}
                  className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-600"
                >
                  {point}
                </span>
              ))}
              {skill.points?.length > 3 ? (
                <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-600">
                  +{skill.points.length - 3} more
                </span>
              ) : null}
            </div>
          </td>
          <td className="px-6 py-4">
            <div className="flex gap-2">
              <Button type="button" variant="secondary" size="sm" onClick={() => onEdit(skill)}>
                Edit
              </Button>
              <Button type="button" variant="danger" size="sm" onClick={() => onDelete(skill)}>
                Delete
              </Button>
            </div>
          </td>
        </tr>
      ))}
    </Table>
  );
}
