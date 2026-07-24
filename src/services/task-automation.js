/**
 * Section 3: Deadlines & Task Automation Service
 * Pure JavaScript implementation (Zero TypeScript)
 */
export class TaskAutomationService {
  static evaluateUrgentStatus(task) {
    const today = new Date('2026-07-24');
    const deadline = new Date(task.deadlineDate);
    const diffDays = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));

    if (task.status === 'Done') {
      return 'Done';
    }
    if (diffDays < 0) {
      return 'Overdue';
    }
    if (diffDays >= 0 && diffDays <= 3) {
      return 'Urgent';
    }
    return task.status;
  }

  static generateGmailNotificationPayload(member, task, triggerType) {
    return {
      recipientEmail: member.gmail,
      subject: `[AI Project Copilot Alert] Task: ${task.name}`,
      body: `Hi ${member.memberName},\n\nThis is an automated notification for task "${task.name}".\nDue Date: ${task.deadlineDate}\nStatus: ${triggerType}\n\nTimezone Anchor: Project Creator Local Time.`,
      dispatchTimestamp: new Date().toISOString()
    };
  }
}
