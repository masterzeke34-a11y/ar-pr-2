import {Zone, Position} from '@/entities/zone';

interface ZoneMapProps{
    zones: Zone[];
    selectedZoneId: string | null;
    isCreating: boolean;
    drawRevision: number;
    onSelectZone:(zoneId: string | null) => void
    onDraftChange: (Coordinates: Position[]) => void
}