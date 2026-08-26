/**
 * 文件图标解析工具
 * 根据文件类型映射到 Ant Design 提供的图标组件,
 * 与表格组件解耦,便于后续替换图标库或自定义图标。
 */

import {
  FolderOutlined,
  RestOutlined,
  FileImageOutlined,
  FileTextOutlined,
  FilePdfOutlined,
  FileWordOutlined,
  FileExcelOutlined,
  FilePptOutlined,
  FileZipOutlined,
  FileMarkdownOutlined,
  PlayCircleOutlined,
  SoundOutlined,
  CodeOutlined,
  FileOutlined,
} from '@ant-design/icons';
import type { ComponentType } from 'react';
import { isRecycleBinDirectoryEntry } from '@/constants/recycleBin';
import { guessFileCategory } from '@/utils/format';

/**
 * 单个图标的描述
 * Component:Ant Design Icon 组件
 * color:颜色(适配冷灰主题,类型色略提高饱和度便于扫读)
 */
interface IconDescriptor {
  Component: ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color: string;
}

/**
 * 根据文件名或目录标识获取对应的图标组件与颜色
 *
 * @param name        文件名(或目录显示名)
 * @param isFolder    是否为目录;为 true 时直接返回文件夹图标
 * @param folderPath  目录条目的完整 `path`(仅目录时需要,用于区分桶根「回收站」与深层同名文件夹)
 */
export function resolveFileIcon(name: string, isFolder: boolean, folderPath?: string): IconDescriptor {
  if (isFolder) {
    // 桶根「回收站」使用垃圾桶图标;深层 `.../回收站/` 仍为普通文件夹样式
    if (
      folderPath !== undefined &&
      isRecycleBinDirectoryEntry({ type: 'directory', name, path: folderPath })
    ) {
      return { Component: RestOutlined, color: '#94a3b8' };
    }
    return { Component: FolderOutlined, color: '#3b82f6' };
  }
  const category = guessFileCategory(name);
  switch (category) {
    case 'image':
      return { Component: FileImageOutlined, color: '#16a34a' };
    case 'video':
      return { Component: PlayCircleOutlined, color: '#7c3aed' };
    case 'audio':
      return { Component: SoundOutlined, color: '#a855f7' };
    case 'pdf':
      return { Component: FilePdfOutlined, color: '#dc2626' };
    case 'word':
      return { Component: FileWordOutlined, color: '#2563eb' };
    case 'excel':
      return { Component: FileExcelOutlined, color: '#15803d' };
    case 'ppt':
      return { Component: FilePptOutlined, color: '#ea580c' };
    case 'archive':
      return { Component: FileZipOutlined, color: '#78716c' };
    case 'text':
      // Markdown 同样归到 text 分类,这里再细分一次
      return name.toLowerCase().endsWith('.md')
        ? { Component: FileMarkdownOutlined, color: '#0f766e' }
        : { Component: FileTextOutlined, color: '#64748b' };
    case 'code':
      return { Component: CodeOutlined, color: '#0284c7' };
    default:
      return { Component: FileOutlined, color: '#94a3b8' };
  }
}
