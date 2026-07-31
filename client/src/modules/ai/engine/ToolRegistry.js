// ToolRegistry.js - Centralized AI Tool Registry for Autonomous Tool-Calling Agent
export class ToolRegistry {
  static tools = new Map();

  static registerTool(name, schema, handler) {
    this.tools.set(name, { name, schema, handler });
  }

  static getTool(name) {
    return this.tools.get(name);
  }

  static listTools() {
    return Array.from(this.tools.values()).map((t) => t.schema);
  }
}
