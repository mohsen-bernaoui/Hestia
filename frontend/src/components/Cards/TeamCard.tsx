import { useTranslation } from 'react-i18next';

const TEAM = [
  { name: 'Baha Eddine Dridi', role: 'Scrum Master', github: 'BahaEddinDridi', linkedin: 'baha-eddine-dridi-88b039203' },
  { name: 'Farah Zekri', role: 'Full-Stack Developer', github: 'farahzekri', linkedin: 'zekri-farah-432891208' },
  { name: 'Mohsen Bernaoui', role: 'Team Leader', github: 'mohsen-bernaoui', linkedin: 'mohsen-bernaoui-94846b274' },
  { name: 'Oumaima Fersi', role: 'Full-Stack Developer', github: 'omaymaf', linkedin: 'fersi-omayma-31815427a' },
  { name: 'Sarra Touhami', role: 'Product Owner', github: 'sarraTouhami', linkedin: 'sarra-touhami-9a2b38276' },
];

const initials = (name: string) => name.split(' ').map((part) => part[0]).slice(0, 2).join('');

const TeamCard = () => {
  const [t] = useTranslation();

  return (
    <section className="bg-gray-50 py-20 dark:bg-boxdark">
      <div className="container mx-auto px-6 md:px-12">
        <h2 className="mb-12 text-center text-2xl font-bold text-gray-900 dark:text-white md:text-4xl">
          {t('Meet our team!')}
        </h2>
        <ul className="grid gap-6 sm:grid-cols-2 md:grid-cols-5">
          {TEAM.map((member) => (
            <li key={member.name} className="rounded-lg bg-white p-6 text-center shadow-sm dark:bg-boxdark-2">
              <span aria-hidden="true" className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-lg font-semibold text-white">
                {initials(member.name)}
              </span>
              <h3 className="font-semibold text-gray-900 dark:text-white">{member.name}</h3>
              <p className="mb-3 text-sm text-gray-600 dark:text-gray-300">{member.role}</p>
              <p className="flex justify-center gap-4 text-sm font-medium">
                <a className="text-primary hover:underline" href={`https://github.com/${member.github}`} target="_blank" rel="noopener noreferrer">GitHub</a>
                <a className="text-primary hover:underline" href={`https://www.linkedin.com/in/${member.linkedin}/`} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default TeamCard;
