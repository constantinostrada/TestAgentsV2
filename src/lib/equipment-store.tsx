'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useReducer,
} from 'react';
import { Employee, Equipment, EquipmentCategory } from '@/types';
import { generateId } from '@/lib/utils';
import { INITIAL_EQUIPMENT, MOCK_EMPLOYEES } from '@/lib/equipment-data';

// ─── State ────────────────────────────────────────────────────────────────────

interface EquipmentState {
  equipment: Equipment[];
  employees: Employee[];
}

const initialState: EquipmentState = {
  equipment: INITIAL_EQUIPMENT,
  employees: MOCK_EMPLOYEES,
};

// ─── Actions ──────────────────────────────────────────────────────────────────

type EquipmentAction =
  | { type: 'ADD_EQUIPMENT'; payload: Omit<Equipment, 'id' | 'createdAt' | 'updatedAt' | 'status' | 'assignedToId'> }
  | { type: 'EDIT_EQUIPMENT'; payload: Omit<Equipment, 'createdAt' | 'updatedAt' | 'status' | 'assignedToId'> }
  | { type: 'DELETE_EQUIPMENT'; payload: string }
  | { type: 'ASSIGN_EQUIPMENT'; payload: { equipmentId: string; employeeId: string } }
  | { type: 'UNASSIGN_EQUIPMENT'; payload: string };

// ─── Reducer ──────────────────────────────────────────────────────────────────

function reducer(state: EquipmentState, action: EquipmentAction): EquipmentState {
  const now = new Date().toISOString();

  switch (action.type) {
    case 'ADD_EQUIPMENT': {
      const newItem: Equipment = {
        ...action.payload,
        id: `eq-${generateId()}`,
        status: 'available',
        assignedToId: null,
        createdAt: now,
        updatedAt: now,
      };
      return { ...state, equipment: [...state.equipment, newItem] };
    }

    case 'EDIT_EQUIPMENT': {
      return {
        ...state,
        equipment: state.equipment.map((eq) =>
          eq.id === action.payload.id
            ? { ...eq, ...action.payload, updatedAt: now }
            : eq,
        ),
      };
    }

    case 'DELETE_EQUIPMENT': {
      return {
        ...state,
        equipment: state.equipment.filter((eq) => eq.id !== action.payload),
      };
    }

    case 'ASSIGN_EQUIPMENT': {
      return {
        ...state,
        equipment: state.equipment.map((eq) =>
          eq.id === action.payload.equipmentId
            ? { ...eq, status: 'assigned', assignedToId: action.payload.employeeId, updatedAt: now }
            : eq,
        ),
      };
    }

    case 'UNASSIGN_EQUIPMENT': {
      return {
        ...state,
        equipment: state.equipment.map((eq) =>
          eq.id === action.payload
            ? { ...eq, status: 'available', assignedToId: null, updatedAt: now }
            : eq,
        ),
      };
    }

    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────

interface EquipmentContextValue {
  state: EquipmentState;
  addEquipment: (data: {
    name: string;
    category: EquipmentCategory;
    serialNumber: string;
    brand: string;
    model: string;
    purchaseDate: string;
    notes?: string;
  }) => void;
  editEquipment: (data: {
    id: string;
    name: string;
    category: EquipmentCategory;
    serialNumber: string;
    brand: string;
    model: string;
    purchaseDate: string;
    notes?: string;
  }) => void;
  deleteEquipment: (id: string) => void;
  assignEquipment: (equipmentId: string, employeeId: string) => void;
  unassignEquipment: (equipmentId: string) => void;
}

const EquipmentContext = createContext<EquipmentContextValue | null>(null);

export function EquipmentProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const addEquipment = useCallback(
    (data: Parameters<EquipmentContextValue['addEquipment']>[0]) => {
      dispatch({ type: 'ADD_EQUIPMENT', payload: data });
    },
    [],
  );

  const editEquipment = useCallback(
    (data: Parameters<EquipmentContextValue['editEquipment']>[0]) => {
      dispatch({ type: 'EDIT_EQUIPMENT', payload: data });
    },
    [],
  );

  const deleteEquipment = useCallback((id: string) => {
    dispatch({ type: 'DELETE_EQUIPMENT', payload: id });
  }, []);

  const assignEquipment = useCallback((equipmentId: string, employeeId: string) => {
    dispatch({ type: 'ASSIGN_EQUIPMENT', payload: { equipmentId, employeeId } });
  }, []);

  const unassignEquipment = useCallback((equipmentId: string) => {
    dispatch({ type: 'UNASSIGN_EQUIPMENT', payload: equipmentId });
  }, []);

  return (
    <EquipmentContext.Provider
      value={{ state, addEquipment, editEquipment, deleteEquipment, assignEquipment, unassignEquipment }}
    >
      {children}
    </EquipmentContext.Provider>
  );
}

export function useEquipment(): EquipmentContextValue {
  const ctx = useContext(EquipmentContext);
  if (!ctx) {
    throw new Error('useEquipment must be used within an EquipmentProvider');
  }
  return ctx;
}
