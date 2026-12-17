import eventProgramSvg from '../assets/event-program.svg';
import GoldDivider from './GoldDivider';

export default function ProgramHeader({
  subtitle = 'In Loving Memory of',
  firstNames = 'Ndondoleni Ndivhuho',
  surname = 'Mosehane',
  rightSlot = null,
}) {
  return (
    <header className="program-header">
      <div className="program-header__top">
        <img
          src={eventProgramSvg}
          alt="Event Program"
          className="program-header__svg"
        />
        {rightSlot && <div className="program-header__action">{rightSlot}</div>}
      </div>

      <GoldDivider align="left" width={36} />

      <p className="program-header__subtitle">{subtitle}</p>
      <p className="program-header__name">
        {firstNames}
        <br />
        {surname}
      </p>
    </header>
  );
}