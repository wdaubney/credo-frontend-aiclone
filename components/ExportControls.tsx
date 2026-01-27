'use client';

import { useState, useCallback } from 'react';
import { toPng, toJpeg } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { InfrastructureNetwork } from '@/types/infrastructure';
import { FloodScenario } from '@/types/flooding';
import {
  exportToCSV,
  exportToJSON,
  exportToGeoJSON,
  calculateStatistics,
  getAffectedAssets,
  downloadFile,
  downloadImage,
} from '@/utils/export';

interface ExportControlsProps {
  networks: InfrastructureNetwork[];
  activeNetworks: Set<string>;
  floodScenario: FloodScenario;
  mapContainerRef: React.RefObject<HTMLDivElement | null>;
  isDark?: boolean;
}

type ExportFormat = 'png' | 'jpeg' | 'csv' | 'json' | 'geojson' | 'pdf';

export default function ExportControls({
  networks,
  activeNetworks,
  floodScenario,
  mapContainerRef,
  isDark = false,
}: ExportControlsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState('');

  const captureMap = useCallback(async (format: 'png' | 'jpeg'): Promise<string> => {
    if (!mapContainerRef.current) {
      throw new Error('Map container not found');
    }

    const mapElement = mapContainerRef.current;
    const options = {
      cacheBust: true,
      pixelRatio: 2,
      backgroundColor: isDark ? '#1f2937' : '#ffffff',
    };

    if (format === 'png') {
      return await toPng(mapElement, options);
    } else {
      return await toJpeg(mapElement, { ...options, quality: 0.95 });
    }
  }, [mapContainerRef, isDark]);

  const handleExportMapImage = useCallback(async (format: 'png' | 'jpeg') => {
    setIsExporting(true);
    setExportProgress(`Capturing map as ${format.toUpperCase()}...`);

    try {
      const dataUrl = await captureMap(format);
      const timestamp = new Date().toISOString().split('T')[0];
      downloadImage(dataUrl, `infrastructure-map-${timestamp}.${format}`);
      setExportProgress('Export complete!');
    } catch (error) {
      console.error('Failed to export map:', error);
      setExportProgress('Export failed. Please try again.');
    } finally {
      setTimeout(() => {
        setIsExporting(false);
        setExportProgress('');
      }, 2000);
    }
  }, [captureMap]);

  const handleExportCSV = useCallback(() => {
    setIsExporting(true);
    setExportProgress('Generating CSV...');

    try {
      const csv = exportToCSV(networks, activeNetworks);
      const timestamp = new Date().toISOString().split('T')[0];
      downloadFile(csv, `infrastructure-data-${timestamp}.csv`, 'text/csv');
      setExportProgress('Export complete!');
    } catch (error) {
      console.error('Failed to export CSV:', error);
      setExportProgress('Export failed. Please try again.');
    } finally {
      setTimeout(() => {
        setIsExporting(false);
        setExportProgress('');
      }, 1500);
    }
  }, [networks, activeNetworks]);

  const handleExportJSON = useCallback(() => {
    setIsExporting(true);
    setExportProgress('Generating JSON...');

    try {
      const json = exportToJSON(networks, activeNetworks, floodScenario);
      const timestamp = new Date().toISOString().split('T')[0];
      downloadFile(json, `infrastructure-data-${timestamp}.json`, 'application/json');
      setExportProgress('Export complete!');
    } catch (error) {
      console.error('Failed to export JSON:', error);
      setExportProgress('Export failed. Please try again.');
    } finally {
      setTimeout(() => {
        setIsExporting(false);
        setExportProgress('');
      }, 1500);
    }
  }, [networks, activeNetworks, floodScenario]);

  const handleExportGeoJSON = useCallback(() => {
    setIsExporting(true);
    setExportProgress('Generating GeoJSON...');

    try {
      const geojson = exportToGeoJSON(networks, activeNetworks);
      const timestamp = new Date().toISOString().split('T')[0];
      downloadFile(
        JSON.stringify(geojson, null, 2),
        `infrastructure-data-${timestamp}.geojson`,
        'application/geo+json'
      );
      setExportProgress('Export complete!');
    } catch (error) {
      console.error('Failed to export GeoJSON:', error);
      setExportProgress('Export failed. Please try again.');
    } finally {
      setTimeout(() => {
        setIsExporting(false);
        setExportProgress('');
      }, 1500);
    }
  }, [networks, activeNetworks]);

  const handleExportPDF = useCallback(async () => {
    setIsExporting(true);
    setExportProgress('Generating PDF report...');

    try {
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const margin = 15;
      let yPosition = margin;

      pdf.setFontSize(20);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Infrastructure Report', margin, yPosition);
      yPosition += 10;

      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      pdf.text(`Generated: ${new Date().toLocaleString()}`, margin, yPosition);
      yPosition += 15;

      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Flooding Scenario', margin, yPosition);
      yPosition += 7;

      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'normal');
      pdf.text(`Scenario: ${floodScenario.name}`, margin, yPosition);
      yPosition += 5;

      const descriptionLines = pdf.splitTextToSize(
        floodScenario.description,
        pageWidth - 2 * margin
      );
      pdf.text(descriptionLines, margin, yPosition);
      yPosition += descriptionLines.length * 5 + 10;

      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Infrastructure Statistics', margin, yPosition);
      yPosition += 7;

      const stats = calculateStatistics(networks, activeNetworks);

      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');

      const statsData = [
        ['Total Nodes', stats.totalNodes.toString()],
        ['Operational Nodes', stats.operationalNodes.toString()],
        ['Degraded Nodes', stats.degradedNodes.toString()],
        ['Offline Nodes', stats.offlineNodes.toString()],
        ['Total Links', stats.totalLinks.toString()],
        ['Operational Links', stats.operationalLinks.toString()],
        ['Degraded Links', stats.degradedLinks.toString()],
        ['Offline Links', stats.offlineLinks.toString()],
      ];

      for (const [label, value] of statsData) {
        pdf.text(`${label}: ${value}`, margin, yPosition);
        yPosition += 5;
      }
      yPosition += 10;

      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Statistics by Network', margin, yPosition);
      yPosition += 7;

      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');

      for (const networkStats of stats.byNetwork) {
        const networkName = networkStats.type.charAt(0).toUpperCase() + networkStats.type.slice(1);
        pdf.setFont('helvetica', 'bold');
        pdf.text(networkName, margin, yPosition);
        yPosition += 5;
        pdf.setFont('helvetica', 'normal');
        pdf.text(`  Nodes: ${networkStats.nodes} (${networkStats.offlineNodes} offline)`, margin, yPosition);
        yPosition += 4;
        pdf.text(`  Links: ${networkStats.links} (${networkStats.offlineLinks} offline)`, margin, yPosition);
        yPosition += 6;
      }
      yPosition += 5;

      const affected = getAffectedAssets(networks, activeNetworks);

      if (affected.nodes.length > 0) {
        if (yPosition > 250) {
          pdf.addPage();
          yPosition = margin;
        }

        pdf.setFontSize(14);
        pdf.setFont('helvetica', 'bold');
        pdf.text('Affected Assets (Offline)', margin, yPosition);
        yPosition += 7;

        pdf.setFontSize(9);
        pdf.setFont('helvetica', 'normal');

        for (const node of affected.nodes.slice(0, 20)) {
          if (yPosition > 280) {
            pdf.addPage();
            yPosition = margin;
          }
          pdf.text(`- ${node.name} (${node.type})`, margin, yPosition);
          yPosition += 4;
        }

        if (affected.nodes.length > 20) {
          pdf.text(`... and ${affected.nodes.length - 20} more offline nodes`, margin, yPosition);
          yPosition += 4;
        }
      }

      setExportProgress('Capturing map image...');

      try {
        const mapImage = await captureMap('png');

        pdf.addPage();
        yPosition = margin;

        pdf.setFontSize(14);
        pdf.setFont('helvetica', 'bold');
        pdf.text('Map View', margin, yPosition);
        yPosition += 10;

        const imgWidth = pageWidth - 2 * margin;
        const imgHeight = imgWidth * 0.6;

        pdf.addImage(mapImage, 'PNG', margin, yPosition, imgWidth, imgHeight);
      } catch (mapError) {
        console.warn('Could not capture map for PDF:', mapError);
        pdf.addPage();
        pdf.setFontSize(12);
        pdf.text('Map image could not be captured.', margin, margin);
      }

      const timestamp = new Date().toISOString().split('T')[0];
      pdf.save(`infrastructure-report-${timestamp}.pdf`);
      setExportProgress('Export complete!');
    } catch (error) {
      console.error('Failed to export PDF:', error);
      setExportProgress('Export failed. Please try again.');
    } finally {
      setTimeout(() => {
        setIsExporting(false);
        setExportProgress('');
      }, 2000);
    }
  }, [networks, activeNetworks, floodScenario, captureMap]);

  const handleExport = useCallback((format: ExportFormat) => {
    setIsOpen(false);

    switch (format) {
      case 'png':
        handleExportMapImage('png');
        break;
      case 'jpeg':
        handleExportMapImage('jpeg');
        break;
      case 'csv':
        handleExportCSV();
        break;
      case 'json':
        handleExportJSON();
        break;
      case 'geojson':
        handleExportGeoJSON();
        break;
      case 'pdf':
        handleExportPDF();
        break;
    }
  }, [handleExportMapImage, handleExportCSV, handleExportJSON, handleExportGeoJSON, handleExportPDF]);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={isExporting}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
          isDark
            ? 'bg-gray-700 hover:bg-gray-600 text-white'
            : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
        } ${isExporting ? 'opacity-50 cursor-not-allowed' : ''}`}
        aria-label="Export options"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
          />
        </svg>
        <span className="text-sm font-medium">Export</span>
        {isExporting && (
          <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
      </button>

      {isOpen && !isExporting && (
        <div
          className={`absolute top-full right-0 mt-2 w-56 rounded-xl shadow-xl border z-50 overflow-hidden ${
            isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}
        >
          <div className={`px-3 py-2 border-b ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
            <p className={`text-xs font-semibold ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              Map Image
            </p>
          </div>
          <button
            onClick={() => handleExport('png')}
            className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
              isDark ? 'hover:bg-gray-700 text-gray-200' : 'hover:bg-gray-50 text-gray-700'
            }`}
          >
            Export as PNG
          </button>
          <button
            onClick={() => handleExport('jpeg')}
            className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
              isDark ? 'hover:bg-gray-700 text-gray-200' : 'hover:bg-gray-50 text-gray-700'
            }`}
          >
            Export as JPEG
          </button>

          <div className={`px-3 py-2 border-t border-b ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
            <p className={`text-xs font-semibold ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              Data Export
            </p>
          </div>
          <button
            onClick={() => handleExport('csv')}
            className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
              isDark ? 'hover:bg-gray-700 text-gray-200' : 'hover:bg-gray-50 text-gray-700'
            }`}
          >
            Export as CSV
          </button>
          <button
            onClick={() => handleExport('json')}
            className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
              isDark ? 'hover:bg-gray-700 text-gray-200' : 'hover:bg-gray-50 text-gray-700'
            }`}
          >
            Export as JSON
          </button>
          <button
            onClick={() => handleExport('geojson')}
            className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
              isDark ? 'hover:bg-gray-700 text-gray-200' : 'hover:bg-gray-50 text-gray-700'
            }`}
          >
            Export as GeoJSON
          </button>

          <div className={`px-3 py-2 border-t border-b ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
            <p className={`text-xs font-semibold ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              Report
            </p>
          </div>
          <button
            onClick={() => handleExport('pdf')}
            className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
              isDark ? 'hover:bg-gray-700 text-gray-200' : 'hover:bg-gray-50 text-gray-700'
            }`}
          >
            Export PDF Report
          </button>
        </div>
      )}

      {isExporting && exportProgress && (
        <div
          className={`absolute top-full right-0 mt-2 px-4 py-3 rounded-lg shadow-lg ${
            isDark ? 'bg-gray-800 text-gray-200' : 'bg-white text-gray-700'
          }`}
        >
          <p className="text-sm">{exportProgress}</p>
        </div>
      )}
    </div>
  );
}
