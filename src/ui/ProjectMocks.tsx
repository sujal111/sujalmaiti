export function ProjectMock({ name }: { name: string }) {
  if (name === 'Lineage') {
    return (
      <div className="mock mock-lineage">
        <p>api/webhooks.py</p>
        <span>Claude Code · reviewed · deployed</span>
        <span>Spec: Payment Gateway Integration</span>
        <b>AI Git Blame · hybrid file</b>
      </div>
    )
  }

  if (name === 'Outage Sim') {
    return (
      <div className="mock mock-outage">
        <p>sev-1 · production is on fire</p>
        <span>What do you check first?</span>
        <b>Graded on process, not luck</b>
      </div>
    )
  }

  if (name === 'Prod Support Agent') {
    return (
      <div className="mock mock-incident">
        <div className="mock-chat">
          <p>Alert storm on checkout.</p>
          <p>Is this a real incident?</p>
          <span>Ask the on-call agent...</span>
        </div>
        <div className="mock-code">
          {Array.from({ length: 12 }, (_, index) => (
            <i key={index} style={{ width: `${38 + ((index * 17) % 50)}%` }} />
          ))}
        </div>
      </div>
    )
  }

  if (name === 'n8n Workflow Automation') {
    return (
      <div className="mock mock-flow">
        <b>Webhook</b>
        <em />
        <b>Filter</b>
        <em />
        <b>Agent</b>
        <em />
        <b>Notify</b>
      </div>
    )
  }

  if (name === 'Nexus AI') {
    return (
      <div className="mock mock-nexus">
        <p>Shall we compare?</p>
        <span>One form. Clear rates.</span>
        <button type="button">Start</button>
      </div>
    )
  }

  if (name === 'Exness Trading Platform') {
    return (
      <div className="mock mock-trade">
        <header>
          <strong>BTC / USD</strong>
          <span>Live</span>
        </header>
        <div className="spark">
          {[40, 55, 48, 70, 62, 80, 74, 90].map((height) => (
            <i key={height} style={{ height: `${height}%` }} />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="mock mock-agents">
      <div>Planner</div>
      <div>Retriever</div>
      <div>Evaluator</div>
      <div>Memory</div>
    </div>
  )
}
