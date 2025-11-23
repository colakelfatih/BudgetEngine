'use server';

import prisma from '@/lib/prisma';
import { BudgetItem, BudgetType, ExpenseType } from '@prisma/client';
import { revalidatePath } from 'next/cache';

const MOCK_USER_ID = 'user-1';

export async function getAnnualPlan(year: number) {
  // Ensure user exists for MVP
  let user = await prisma.user.findUnique({ where: { id: MOCK_USER_ID } });
  if (!user) {
    user = await prisma.user.create({
      data: { id: MOCK_USER_ID, email: 'demo@example.com', name: 'Demo User' }
    });
  }

  const plan = await prisma.annualPlan.findUnique({
    where: {
      userId_year: {
        userId: MOCK_USER_ID,
        year: year
      }
    },
    include: {
      budgetItems: true,
      risks: true,
      goals: true
    }
  });

  if (!plan) {
    // Create default plan if not exists
    return await prisma.annualPlan.create({
      data: {
        year,
        userId: MOCK_USER_ID
      },
      include: {
        budgetItems: true,
        risks: true,
        goals: true
      }
    });
  }

  return plan;
}

export async function upsertBudgetItem(
  planId: string, 
  data: { 
    id?: string; 
    name: string; 
    type: BudgetType; 
    expenseType?: ExpenseType; 
    plannedAmount: number; 
    isRecurring: boolean 
  }
) {
  if (data.id) {
    await prisma.budgetItem.update({
      where: { id: data.id },
      data: {
        name: data.name,
        type: data.type,
        expenseType: data.expenseType,
        plannedAmount: data.plannedAmount,
        isRecurring: data.isRecurring
      }
    });
  } else {
    await prisma.budgetItem.create({
      data: {
        annualPlanId: planId,
        name: data.name,
        type: data.type,
        expenseType: data.expenseType,
        plannedAmount: data.plannedAmount,
        isRecurring: data.isRecurring
      }
    });
  }
  revalidatePath('/budget');
}

export async function deleteBudgetItem(id: string) {
  await prisma.budgetItem.delete({ where: { id } });
  revalidatePath('/budget');
}


