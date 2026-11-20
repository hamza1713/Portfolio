import { useState } from "react";
import { Check, Code2, Copy, Play, Server, Terminal } from "lucide-react";

type MCPTool = {
  name: string;
  description: string;
  parameters: Record<string, unknown>;
  sampleRequest: Record<string, unknown>;
  sampleResponse: Record<string, unknown>;
};

const MCP_TOOLS: Record<string, MCPTool> = {
  review_diff: {
    name: "review_diff",
    description:
      "Runs the end-to-end evidence-first review pipeline (pre-ingestion shield, AST/SAST, bounded crew, SARIF).",
    parameters: {
      type: "object",
      properties: {
        diff: { type: "string", description: "Unified pull request diff hunk" },
        repo_path: { type: "string", description: "Root workspace directory" },
        shadow_mode: {
          type: "boolean",
          default: true,
          description: "Run full advisory analysis without posting comments",
        },
      },
      required: ["diff"],
    },
    sampleRequest: {
      jsonrpc: "2.0",
      id: "call_01",
      method: "tools/call",
      params: {
        name: "review_diff",
        arguments: {
          diff: "- async def login(req):\n-     if await check_creds_async(req):\n+ async def login(req):\n+     if check_creds_async(req):\n+         return {'status': 'ok'}",
          shadow_mode: true,
        },
      },
    },
    sampleResponse: {
      jsonrpc: "2.0",
      id: "call_01",
      result: {
        verdict: "REQUEST CHANGES",
        analysis_complete: true,
        findings: [
          {
            rule_id: "AI-ASYNC-001",
            severity: "CRITICAL",
            fingerprint: "fp_auth_async_0192",
            title: "Unawaited async coroutine in conditional check",
            remediation: "if await check_creds_async(req):",
          },
        ],
        sarif_version: "2.1.0",
      },
    },
  },
  scan_sast_patterns: {
    name: "scan_sast_patterns",
    description:
      "Runs regex SAST, Python AST security scanner, Trojan Source stripping, and supply-chain slopsquatting checks.",
    parameters: {
      type: "object",
      properties: {
        git_diff: { type: "string", description: "Unified diff chunk" },
        languages: {
          type: "array",
          items: {
            type: "string",
            enum: ["python", "typescript", "javascript", "go", "java", "rust"],
          },
        },
      },
      required: ["git_diff"],
    },
    sampleRequest: {
      jsonrpc: "2.0",
      id: "call_02",
      method: "tools/call",
      params: {
        name: "scan_sast_patterns",
        arguments: {
          git_diff:
            "+ import flask_auth_helpers\n+ subprocess.run(f'nslookup {user_domain}', shell=True)",
          languages: ["python"],
        },
      },
    },
    sampleResponse: {
      jsonrpc: "2.0",
      id: "call_02",
      result: {
        findings: [
          {
            rule_id: "SEC-SLOPSQUAT-001",
            cwe: "CWE-1357",
            severity: "CRITICAL",
            message:
              "Dependency 'flask_auth_helpers' flagged as potential slopsquatted package.",
          },
          {
            rule_id: "SEC-003",
            cwe: "CWE-78",
            severity: "HIGH",
            message: "subprocess.run(shell=True) receives unsanitized input.",
          },
        ],
        total_issues: 2,
      },
    },
  },
  check_governance_rules: {
    name: "check_governance_rules",
    description:
      "Evaluates repository .code-review.yaml policies deterministically with zero LLM token cost.",
    parameters: {
      type: "object",
      properties: {
        config_path: { type: "string", default: ".code-review.yaml" },
        changed_files: { type: "array", items: { type: "string" } },
      },
      required: ["changed_files"],
    },
    sampleRequest: {
      jsonrpc: "2.0",
      id: "call_03",
      method: "tools/call",
      params: {
        name: "check_governance_rules",
        arguments: {
          config_path: ".code-review.yaml",
          changed_files: ["services/auth.py", "db/queries.py"],
        },
      },
    },
    sampleResponse: {
      jsonrpc: "2.0",
      id: "call_03",
      result: {
        compliant: false,
        llm_tokens_used: 0,
        violations: [
          {
            id: "gov-no-raw-sql",
            severity: "BLOCKING",
            message: "Raw SQL queries using f-string interpolation are prohibited.",
            suggested_fix:
              "db.query('SELECT * FROM users WHERE id = %s', (user_id,))",
          },
        ],
      },
    },
  },
  find_impacted_callers: {
    name: "find_impacted_callers",
    description:
      "Queries the 6-language Tree-Sitter code graph to trace cross-file downstream callers and blast radius.",
    parameters: {
      type: "object",
      properties: {
        symbol: { type: "string", description: "Modified function or method" },
        file_path: { type: "string", description: "Origin file path" },
        max_depth: { type: "number", default: 3 },
      },
      required: ["symbol", "file_path"],
    },
    sampleRequest: {
      jsonrpc: "2.0",
      id: "call_04",
      method: "tools/call",
      params: {
        name: "find_impacted_callers",
        arguments: {
          symbol: "authenticate_user",
          file_path: "services/auth.py",
          max_depth: 3,
        },
      },
    },
    sampleResponse: {
      jsonrpc: "2.0",
      id: "call_04",
      result: {
        target: "services.auth.authenticate_user",
        callers: [
          { caller: "api.routes.login_handler", hop: 1, file: "api/routes.py:42" },
          { caller: "api.routes.refresh_token", hop: 1, file: "api/routes.py:96" },
        ],
        contract_drift_detected: false,
      },
    },
  },
  query_semantic_context: {
    name: "query_semantic_context",
    description:
      "Retrieves related cross-file code snippets via semantic RAG (offline hashing, Gemini, or sentence-transformers).",
    parameters: {
      type: "object",
      properties: {
        query: { type: "string", description: "Semantic code search query" },
        top_k: { type: "number", default: 5 },
      },
      required: ["query"],
    },
    sampleRequest: {
      jsonrpc: "2.0",
      id: "call_05",
      method: "tools/call",
      params: {
        name: "query_semantic_context",
        arguments: {
          query: "JWT verification and stale role invalidation middleware",
          top_k: 3,
        },
      },
    },
    sampleResponse: {
      jsonrpc: "2.0",
      id: "call_05",
      result: {
        embedder: "hashing",
        matches: [
          {
            file: "src/security/jwt_guard.py",
            lines: "18-52",
            score: 0.91,
          },
          {
            file: "src/api/dependencies.py",
            lines: "10-34",
            score: 0.84,
          },
        ],
      },
    },
  },
  generate_unit_tests: {
    name: "generate_unit_tests",
    description:
      "Synthesizes targeted pytest regression tests for flagged Python defects (opt-in sandbox execution).",
    parameters: {
      type: "object",
      properties: {
        rule_id: { type: "string" },
        target_file: { type: "string" },
        execute_in_sandbox: { type: "boolean", default: false },
      },
      required: ["rule_id", "target_file"],
    },
    sampleRequest: {
      jsonrpc: "2.0",
      id: "call_06",
      method: "tools/call",
      params: {
        name: "generate_unit_tests",
        arguments: {
          rule_id: "AI-ASYNC-001",
          target_file: "services/auth.py",
          execute_in_sandbox: true,
        },
      },
    },
    sampleResponse: {
      jsonrpc: "2.0",
      id: "call_06",
      result: {
        test_file: "tests/test_repro_ai_async_001.py",
        sandbox_exit_code: 1,
        evidence_status: "REPRODUCED",
        summary:
          "Regression test failed on vulnerable head commit; ready to validate patch.",
      },
    },
  },
  get_team_memory: {
    name: "get_team_memory",
    description:
      "Loads learned team conventions, suppressed false-positive fingerprints, and rule calibration state.",
    parameters: {
      type: "object",
      properties: {
        repository: { type: "string" },
        include_probationary_rules: { type: "boolean", default: true },
      },
      required: ["repository"],
    },
    sampleRequest: {
      jsonrpc: "2.0",
      id: "call_07",
      method: "tools/call",
      params: {
        name: "get_team_memory",
        arguments: {
          repository: "github:github.com/org/payments-api",
          include_probationary_rules: true,
        },
      },
    },
    sampleResponse: {
      jsonrpc: "2.0",
      id: "call_07",
      result: {
        learned_conventions: [
          "All database writes must pass through RepositoryUnitOfWork",
        ],
        probationary_rules: ["style-implicit-str-concat"],
        active_suppressions: 3,
      },
    },
  },
  verify_ticket_compliance: {
    name: "verify_ticket_compliance",
    description:
      "Cross-checks PR diff changes against linked issue or ticket acceptance criteria.",
    parameters: {
      type: "object",
      properties: {
        ticket_id: { type: "string", description: "Issue or ticket ID" },
        acceptance_criteria: { type: "array", items: { type: "string" } },
        diff: { type: "string" },
      },
      required: ["ticket_id", "diff"],
    },
    sampleRequest: {
      jsonrpc: "2.0",
      id: "call_08",
      method: "tools/call",
      params: {
        name: "verify_ticket_compliance",
        arguments: {
          ticket_id: "#42",
          acceptance_criteria: [
            "Reject JWT if user role changed in DB",
            "Return HTTP 401 on stale token",
          ],
          diff: "+ if db_role != token_role: raise HTTPException(401)",
        },
      },
    },
    sampleResponse: {
      jsonrpc: "2.0",
      id: "call_08",
      result: {
        ticket_id: "#42",
        criteria_matched: 2,
        criteria_total: 2,
        status: "ALIGNED",
      },
    },
  },
};

export function MCPInspector() {
  const [activeTool, setActiveTool] = useState<string>("review_diff");
  const [viewMode, setViewMode] = useState<"payload" | "schema">("payload");
  const [simulated, setSimulated] = useState(false);
  const [copied, setCopied] = useState(false);

  const tool = MCP_TOOLS[activeTool];

  const handleCopy = () => {
    const textToCopy = JSON.stringify(
      viewMode === "payload"
        ? simulated
          ? tool.sampleResponse
          : tool.sampleRequest
        : tool.parameters,
      null,
      2
    );
    navigator.clipboard?.writeText(textToCopy).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="mcp-inspector" id="mcp-lab">
      <div className="mcp-header">
        <div className="mcp-title-wrap">
          <span className="status-tag">
            <Server size={14} className="text-[#64D8C3]" aria-hidden="true" />
            <span>Model Context Protocol (code-review-mcp · 8 Tools)</span>
          </span>
          <h3>Interactive Agent Tool &amp; JSON-RPC 2.0 Protocol Explorer</h3>
          <p className="mcp-subtitle">
            Inspect all 8 stdio MCP server tools exposed by AI Code Review Agent
            v3.0 for Claude Code, Cursor, and local developer workflows.
          </p>
        </div>
      </div>

      <div className="mcp-grid">
        {/* Tool Selector Nav */}
        <div className="mcp-sidebar">
          <p className="mcp-nav-label">Registered MCP Server Tools (8)</p>
          <div className="mcp-tools-list">
            {Object.keys(MCP_TOOLS).map(key => {
              const item = MCP_TOOLS[key];
              const isSelected = activeTool === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setActiveTool(key);
                    setSimulated(false);
                  }}
                  className={`mcp-tool-btn ${isSelected ? "mcp-tool-btn--active" : ""}`}
                >
                  <Code2 size={15} aria-hidden="true" />
                  <div className="mcp-tool-info">
                    <span className="mcp-tool-name">{item.name}</span>
                    <span className="mcp-tool-desc">{item.description}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mcp-spec-badge">
            <span>Stdio JSON-RPC 2.0 Server</span>
            <p>
              Launch with <code>code-review-mcp</code> in Claude Code &amp;
              Cursor.
            </p>
          </div>
        </div>

        {/* Protocol Console Display */}
        <div className="mcp-terminal">
          <div className="mcp-terminal-bar">
            <div className="mcp-terminal-tabs">
              <button
                type="button"
                onClick={() => setViewMode("payload")}
                className={`terminal-tab ${viewMode === "payload" ? "terminal-tab--active" : ""}`}
              >
                <Terminal size={14} aria-hidden="true" />
                <span>JSON-RPC Flow</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("schema")}
                className={`terminal-tab ${viewMode === "schema" ? "terminal-tab--active" : ""}`}
              >
                <Code2 size={14} aria-hidden="true" />
                <span>Input Schema</span>
              </button>
            </div>

            <div className="terminal-actions">
              {viewMode === "payload" && (
                <button
                  type="button"
                  onClick={() => setSimulated(!simulated)}
                  className="terminal-btn terminal-btn--run"
                >
                  <Play size={13} aria-hidden="true" />
                  <span>
                    {simulated ? "View Request" : "Simulate Response"}
                  </span>
                </button>
              )}
              <button
                type="button"
                onClick={handleCopy}
                className="terminal-btn"
                title="Copy JSON"
              >
                {copied ? (
                  <Check size={14} aria-hidden="true" />
                ) : (
                  <Copy size={14} aria-hidden="true" />
                )}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>

          <div className="mcp-terminal-body">
            <div className="mcp-message-meta">
              <span className="meta-tag">
                {viewMode === "schema"
                  ? "tools/list schema definition"
                  : simulated
                    ? "Sample JSON-RPC 2.0 Response"
                    : "tools/call Inbound Request Payload"}
              </span>
              <span className="meta-tool">tool: {tool.name}</span>
            </div>

            <pre className="mcp-code-block">
              <code>
                {JSON.stringify(
                  viewMode === "payload"
                    ? simulated
                      ? tool.sampleResponse
                      : tool.sampleRequest
                    : tool.parameters,
                  null,
                  2
                )}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
