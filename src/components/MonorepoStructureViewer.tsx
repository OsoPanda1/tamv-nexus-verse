import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChevronRight, Folder, File, GitBranch } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

interface TreeNode {
  name: string;
  type: 'folder' | 'file';
  children?: TreeNode[];
  description?: string;
}

const monorepoStructure: TreeNode = {
  name: 'tamv-core-singularity',
  type: 'folder',
  children: [
    {
      name: 'apps',
      type: 'folder',
      description: 'Aplicaciones principales del ecosistema',
      children: [
        { name: 'web', type: 'folder', description: 'App principal social/metaverso' },
        { name: 'xr', type: 'folder', description: 'Experiencias XR/WebXR' },
        { name: 'banco', type: 'folder', description: 'Banco TAMV' },
        { name: 'puentes', type: 'folder', description: 'Puentes Oníricos' },
        { name: 'dev-hub', type: 'folder', description: 'Portal developers + Codex' },
      ]
    },
    {
      name: 'backend',
      type: 'folder',
      description: 'Servicios backend y APIs',
      children: [
        { name: 'api-gateway', type: 'folder' },
        { 
          name: 'services', 
          type: 'folder',
          children: [
            { name: 'identity', type: 'folder' },
            { name: 'tamvcrums', type: 'folder' },
            { name: 'dreamspaces', type: 'folder' },
            { name: 'economy', type: 'folder' },
            { name: 'notifications', type: 'folder' },
          ]
        },
      ]
    },
    {
      name: 'packages',
      type: 'folder',
      description: 'Paquetes compartidos',
      children: [
        { name: 'ui', type: 'folder', description: 'Componentes UI compartidos' },
        { name: 'isabella-core', type: 'folder', description: 'Motor IA Isabella' },
        { name: 'tamv-core-domain', type: 'folder', description: 'Lógica de dominio' },
        { name: 'telemetry', type: 'folder', description: 'Observabilidad' },
      ]
    },
    {
      name: 'docs',
      type: 'folder',
      description: 'Documentación técnica',
      children: [
        { name: 'codex', type: 'folder' },
        { name: 'api', type: 'folder' },
        { name: 'dev-hub', type: 'folder' },
      ]
    },
    {
      name: 'absorbed',
      type: 'folder',
      description: 'Repos absorbidos con historia Git',
      children: [
        { name: 'repo-docs-hub', type: 'folder' },
        { name: 'tamv-digital-nexus', type: 'folder' },
        { name: 'dreamspace-nexus', type: 'folder' },
        { name: '...', type: 'folder' },
      ]
    },
    { name: '.singularity-state.json', type: 'file', description: 'Estado de absorción' },
    { name: 'ANALYSIS.md', type: 'file', description: 'Reporte de análisis' },
    { name: 'MIGRATION_PLAN.md', type: 'file', description: 'Plan de migración' },
    { name: 'CODEOWNERS', type: 'file', description: 'Ownership del código' },
  ]
};

const TreeItem = ({ node, depth = 0 }: { node: TreeNode; depth?: number }) => {
  const [isOpen, setIsOpen] = useState(depth < 2);
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div>
      <motion.div
        className={`flex items-center gap-2 py-2 px-3 rounded cursor-pointer hover:bg-primary/10 transition-colors ${
          depth === 0 ? 'font-bold' : ''
        }`}
        style={{ paddingLeft: `${depth * 20 + 12}px` }}
        onClick={() => hasChildren && setIsOpen(!isOpen)}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: depth * 0.05 }}
      >
        {hasChildren && (
          <ChevronRight 
            className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-90' : ''}`} 
          />
        )}
        {!hasChildren && <span className="w-4" />}
        
        {node.type === 'folder' ? (
          <Folder className={`w-4 h-4 ${hasChildren ? 'text-primary' : 'text-muted-foreground'}`} />
        ) : (
          <File className="w-4 h-4 text-muted-foreground" />
        )}
        
        <span className={node.type === 'folder' ? 'font-medium' : 'text-muted-foreground'}>
          {node.name}
        </span>
        
        {node.description && (
          <span className="text-xs text-muted-foreground ml-2">
            - {node.description}
          </span>
        )}
      </motion.div>
      
      {hasChildren && isOpen && (
        <div>
          {node.children!.map((child, index) => (
            <TreeItem key={index} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

export const MonorepoStructureViewer = () => {
  return (
    <Card className="glass-tamv p-6">
      <div className="flex items-center gap-2 mb-4">
        <GitBranch className="w-5 h-5 text-primary" />
        <h3 className="text-xl font-bold">Estructura del Monorepo Madre</h3>
      </div>
      <p className="text-sm text-muted-foreground mb-4">
        Arquitectura propuesta para unificar todos los repositorios TAMV
      </p>
      <ScrollArea className="h-[600px] pr-4">
        <TreeItem node={monorepoStructure} />
      </ScrollArea>
    </Card>
  );
};
