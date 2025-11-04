import { InfrastructureNetwork } from '@/types/infrastructure';

// Sample data centered around Kings Lynn, Norfolk, UK
// Kings Lynn coordinates: 52.7531° N, 0.3979° E
// Expanded to cover a much larger geographic area with 3x more assets
// Each network type is spatially offset to avoid stacking on the map
export const sampleInfrastructure: InfrastructureNetwork[] = [
  {
    type: 'telecom',
    color: '#3B82F6', // Blue
    icon: '📡',
    nodes: [
      // Central Kings Lynn - offset +0.015 to longitude (shift east for telecom)
      { id: 'tc1', type: 'telecom', name: 'Kings Lynn Central Exchange', lat: 52.7531, lng: 0.4200, status: 'operational', capacity: 12000 },
      { id: 'tc2', type: 'telecom', name: 'North Wootton Tower', lat: 52.7820, lng: 0.4470, status: 'operational', capacity: 6000 },
      { id: 'tc3', type: 'telecom', name: 'South Lynn Hub', lat: 52.7200, lng: 0.3970, status: 'operational', capacity: 7500 },
      { id: 'tc4', type: 'telecom', name: 'Gaywood Station', lat: 52.7450, lng: 0.3820, status: 'operational', capacity: 5000 },
      { id: 'tc5', type: 'telecom', name: 'Hardwick Relay', lat: 52.7750, lng: 0.3670, status: 'operational', capacity: 4500 },

      // Western Area
      { id: 'tc6', type: 'telecom', name: 'West Winch Node', lat: 52.7320, lng: 0.3570, status: 'operational', capacity: 5500 },
      { id: 'tc7', type: 'telecom', name: 'Setch Tower', lat: 52.7100, lng: 0.3420, status: 'operational', capacity: 3500 },
      { id: 'tc8', type: 'telecom', name: 'Middleton Relay', lat: 52.7600, lng: 0.3170, status: 'operational', capacity: 4000 },
      { id: 'tc9', type: 'telecom', name: 'Blackborough End Station', lat: 52.7250, lng: 0.3020, status: 'operational', capacity: 3800 },

      // Northern Area
      { id: 'tc10', type: 'telecom', name: 'Terrington St Clement Tower', lat: 52.7950, lng: 0.3320, status: 'operational', capacity: 4000 },
      { id: 'tc11', type: 'telecom', name: 'Tilney All Saints Hub', lat: 52.8100, lng: 0.3720, status: 'operational', capacity: 4200 },
      { id: 'tc12', type: 'telecom', name: 'Walpole Cross Keys Node', lat: 52.8200, lng: 0.4320, status: 'operational', capacity: 3600 },
      { id: 'tc13', type: 'telecom', name: 'West Walton Tower', lat: 52.7850, lng: 0.3520, status: 'operational', capacity: 3400 },

      // Eastern Area
      { id: 'tc14', type: 'telecom', name: 'Wiggenhall Tower', lat: 52.7100, lng: 0.4720, status: 'operational', capacity: 3800 },
      { id: 'tc15', type: 'telecom', name: 'East Winch Relay', lat: 52.7680, lng: 0.5520, status: 'operational', capacity: 3500 },
      { id: 'tc16', type: 'telecom', name: 'Narborough Station', lat: 52.7450, lng: 0.5920, status: 'operational', capacity: 4100 },
      { id: 'tc17', type: 'telecom', name: 'Pentney Hub', lat: 52.7850, lng: 0.5770, status: 'operational', capacity: 3900 },
      { id: 'tc18', type: 'telecom', name: 'West Bilney Node', lat: 52.7300, lng: 0.5620, status: 'operational', capacity: 3300 },

      // Southern Area
      { id: 'tc19', type: 'telecom', name: 'Clenchwarton Node', lat: 52.7050, lng: 0.3770, status: 'operational', capacity: 4200 },
      { id: 'tc20', type: 'telecom', name: 'Terrington St John Tower', lat: 52.6850, lng: 0.4070, status: 'operational', capacity: 3700 },
      { id: 'tc21', type: 'telecom', name: 'Walpole St Peter Relay', lat: 52.6700, lng: 0.4520, status: 'operational', capacity: 3500 },
      { id: 'tc22', type: 'telecom', name: 'Walpole St Andrew Hub', lat: 52.6850, lng: 0.4870, status: 'operational', capacity: 3600 },

      // Outer Ring
      { id: 'tc23', type: 'telecom', name: 'Stow Bardolph Station', lat: 52.6550, lng: 0.3720, status: 'operational', capacity: 3200 },
      { id: 'tc24', type: 'telecom', name: 'Watlington Tower', lat: 52.6700, lng: 0.3120, status: 'operational', capacity: 3100 },
      { id: 'tc25', type: 'telecom', name: 'Shouldham Node', lat: 52.6950, lng: 0.5420, status: 'operational', capacity: 3400 },
      { id: 'tc26', type: 'telecom', name: 'Denver Relay', lat: 52.6400, lng: 0.4170, status: 'operational', capacity: 3300 },
      { id: 'tc27', type: 'telecom', name: 'Downham Market Hub', lat: 52.6050, lng: 0.4070, status: 'operational', capacity: 5000 },
      { id: 'tc28', type: 'telecom', name: 'North Runcton Tower', lat: 52.7700, lng: 0.2870, status: 'operational', capacity: 3200 },
      { id: 'tc29', type: 'telecom', name: 'Marshland St James Node', lat: 52.7900, lng: 0.4020, status: 'operational', capacity: 3100 },
      { id: 'tc30', type: 'telecom', name: 'Dersingham Relay', lat: 52.8450, lng: 0.5120, status: 'operational', capacity: 3800 },
    ],
    links: [
      // Central connections
      { id: 'tl1', type: 'telecom', from: 'tc1', to: 'tc2', status: 'operational', capacity: 6000 },
      { id: 'tl2', type: 'telecom', from: 'tc1', to: 'tc3', status: 'operational', capacity: 7000 },
      { id: 'tl3', type: 'telecom', from: 'tc1', to: 'tc4', status: 'operational', capacity: 5000 },
      { id: 'tl4', type: 'telecom', from: 'tc1', to: 'tc5', status: 'operational', capacity: 4500 },
      { id: 'tl5', type: 'telecom', from: 'tc1', to: 'tc6', status: 'operational', capacity: 5500 },
      { id: 'tl6', type: 'telecom', from: 'tc1', to: 'tc14', status: 'operational', capacity: 3800 },
      { id: 'tl7', type: 'telecom', from: 'tc1', to: 'tc19', status: 'operational', capacity: 4200 },
      { id: 'tl8', type: 'telecom', from: 'tc1', to: 'tc10', status: 'operational', capacity: 4000 },
      // Ring connections
      { id: 'tl9', type: 'telecom', from: 'tc2', to: 'tc5', status: 'operational', capacity: 3000 },
      { id: 'tl10', type: 'telecom', from: 'tc2', to: 'tc15', status: 'operational', capacity: 3500 },
      { id: 'tl11', type: 'telecom', from: 'tc3', to: 'tc19', status: 'operational', capacity: 4000 },
      { id: 'tl12', type: 'telecom', from: 'tc4', to: 'tc6', status: 'operational', capacity: 3500 },
      { id: 'tl13', type: 'telecom', from: 'tc5', to: 'tc10', status: 'operational', capacity: 3200 },
      // Western links
      { id: 'tl14', type: 'telecom', from: 'tc6', to: 'tc7', status: 'operational', capacity: 3000 },
      { id: 'tl15', type: 'telecom', from: 'tc6', to: 'tc9', status: 'operational', capacity: 2800 },
      { id: 'tl16', type: 'telecom', from: 'tc8', to: 'tc5', status: 'operational', capacity: 3200 },
      { id: 'tl17', type: 'telecom', from: 'tc8', to: 'tc28', status: 'operational', capacity: 2500 },
      { id: 'tl18', type: 'telecom', from: 'tc9', to: 'tc24', status: 'operational', capacity: 2600 },
      // Northern links
      { id: 'tl19', type: 'telecom', from: 'tc10', to: 'tc11', status: 'operational', capacity: 3500 },
      { id: 'tl20', type: 'telecom', from: 'tc11', to: 'tc12', status: 'operational', capacity: 3200 },
      { id: 'tl21', type: 'telecom', from: 'tc11', to: 'tc13', status: 'operational', capacity: 3000 },
      { id: 'tl22', type: 'telecom', from: 'tc12', to: 'tc29', status: 'operational', capacity: 2800 },
      { id: 'tl23', type: 'telecom', from: 'tc12', to: 'tc30', status: 'operational', capacity: 3100 },
      // Eastern links
      { id: 'tl24', type: 'telecom', from: 'tc14', to: 'tc15', status: 'operational', capacity: 3000 },
      { id: 'tl25', type: 'telecom', from: 'tc15', to: 'tc16', status: 'operational', capacity: 3500 },
      { id: 'tl26', type: 'telecom', from: 'tc15', to: 'tc17', status: 'operational', capacity: 3200 },
      { id: 'tl27', type: 'telecom', from: 'tc16', to: 'tc18', status: 'operational', capacity: 2900 },
      { id: 'tl28', type: 'telecom', from: 'tc18', to: 'tc25', status: 'operational', capacity: 2700 },
      // Southern links
      { id: 'tl29', type: 'telecom', from: 'tc19', to: 'tc20', status: 'operational', capacity: 3500 },
      { id: 'tl30', type: 'telecom', from: 'tc20', to: 'tc21', status: 'operational', capacity: 3200 },
      { id: 'tl31', type: 'telecom', from: 'tc21', to: 'tc22', status: 'operational', capacity: 3000 },
      { id: 'tl32', type: 'telecom', from: 'tc20', to: 'tc23', status: 'operational', capacity: 2800 },
      { id: 'tl33', type: 'telecom', from: 'tc23', to: 'tc26', status: 'operational', capacity: 2600 },
      { id: 'tl34', type: 'telecom', from: 'tc26', to: 'tc27', status: 'operational', capacity: 3200 },
      { id: 'tl35', type: 'telecom', from: 'tc22', to: 'tc25', status: 'operational', capacity: 2900 },
    ],
  },
  {
    type: 'power',
    color: '#10B981', // Green
    icon: '⚡',
    nodes: [
      // Central Kings Lynn - offset -0.015 from longitude (shift west for power)
      { id: 'pw1', type: 'power', name: 'Kings Lynn Power Station', lat: 52.7600, lng: 0.3630, status: 'operational', capacity: 60000 },
      { id: 'pw2', type: 'power', name: 'North End Substation', lat: 52.7780, lng: 0.3880, status: 'operational', capacity: 18000 },
      { id: 'pw3', type: 'power', name: 'South Lynn Substation', lat: 52.7250, lng: 0.3680, status: 'operational', capacity: 15000 },
      { id: 'pw4', type: 'power', name: 'Gaywood Distribution', lat: 52.7480, lng: 0.3330, status: 'operational', capacity: 12000 },
      { id: 'pw5', type: 'power', name: 'Hardwick Substation', lat: 52.7720, lng: 0.3180, status: 'operational', capacity: 10000 },

      // Western Area
      { id: 'pw6', type: 'power', name: 'West Winch Grid', lat: 52.7300, lng: 0.3080, status: 'operational', capacity: 11000 },
      { id: 'pw7', type: 'power', name: 'Setch Substation', lat: 52.7050, lng: 0.2930, status: 'operational', capacity: 8500 },
      { id: 'pw8', type: 'power', name: 'Middleton Distribution', lat: 52.7620, lng: 0.2680, status: 'operational', capacity: 9500 },
      { id: 'pw9', type: 'power', name: 'Blackborough Grid', lat: 52.7200, lng: 0.2530, status: 'operational', capacity: 8000 },
      { id: 'pw10', type: 'power', name: 'North Runcton Substation', lat: 52.7750, lng: 0.2380, status: 'operational', capacity: 7500 },

      // Northern Area
      { id: 'pw11', type: 'power', name: 'Terrington Substation', lat: 52.8000, lng: 0.2830, status: 'operational', capacity: 9000 },
      { id: 'pw12', type: 'power', name: 'Tilney Grid', lat: 52.8150, lng: 0.3330, status: 'operational', capacity: 9200 },
      { id: 'pw13', type: 'power', name: 'Walpole Cross Keys Distribution', lat: 52.8250, lng: 0.3930, status: 'operational', capacity: 8800 },
      { id: 'pw14', type: 'power', name: 'West Walton Substation', lat: 52.7900, lng: 0.3030, status: 'operational', capacity: 7800 },
      { id: 'pw15', type: 'power', name: 'Marshland Grid', lat: 52.7950, lng: 0.3630, status: 'operational', capacity: 8200 },

      // Eastern Area
      { id: 'pw16', type: 'power', name: 'Wiggenhall Distribution', lat: 52.7080, lng: 0.4330, status: 'operational', capacity: 8500 },
      { id: 'pw17', type: 'power', name: 'East Winch Grid', lat: 52.7650, lng: 0.4980, status: 'operational', capacity: 7000 },
      { id: 'pw18', type: 'power', name: 'Narborough Substation', lat: 52.7500, lng: 0.5530, status: 'operational', capacity: 9800 },
      { id: 'pw19', type: 'power', name: 'Pentney Distribution', lat: 52.7900, lng: 0.5380, status: 'operational', capacity: 8600 },
      { id: 'pw20', type: 'power', name: 'West Bilney Grid', lat: 52.7250, lng: 0.5280, status: 'operational', capacity: 7400 },
      { id: 'pw21', type: 'power', name: 'Dersingham Substation', lat: 52.8500, lng: 0.4730, status: 'operational', capacity: 8900 },

      // Southern Area
      { id: 'pw22', type: 'power', name: 'Clenchwarton Substation', lat: 52.7020, lng: 0.3380, status: 'operational', capacity: 9500 },
      { id: 'pw23', type: 'power', name: 'Terrington St John Grid', lat: 52.6800, lng: 0.3680, status: 'operational', capacity: 8700 },
      { id: 'pw24', type: 'power', name: 'Walpole St Peter Distribution', lat: 52.6650, lng: 0.4130, status: 'operational', capacity: 8300 },
      { id: 'pw25', type: 'power', name: 'Walpole St Andrew Substation', lat: 52.6900, lng: 0.4480, status: 'operational', capacity: 8100 },
      { id: 'pw26', type: 'power', name: 'Stow Bardolph Grid', lat: 52.6500, lng: 0.3230, status: 'operational', capacity: 7600 },
      { id: 'pw27', type: 'power', name: 'Watlington Distribution', lat: 52.6650, lng: 0.2630, status: 'operational', capacity: 7200 },
      { id: 'pw28', type: 'power', name: 'Shouldham Substation', lat: 52.7000, lng: 0.5030, status: 'operational', capacity: 7800 },
      { id: 'pw29', type: 'power', name: 'Denver Grid', lat: 52.6350, lng: 0.3780, status: 'operational', capacity: 8400 },
      { id: 'pw30', type: 'power', name: 'Downham Market Substation', lat: 52.6000, lng: 0.3680, status: 'operational', capacity: 11000 },

      // Emergency & Support
      { id: 'pw31', type: 'power', name: 'Fairstead Distribution', lat: 52.7500, lng: 0.4080, status: 'operational', capacity: 8000 },
      { id: 'pw32', type: 'power', name: 'Emergency Backup Generator', lat: 52.7550, lng: 0.3530, status: 'operational', capacity: 5000 },
      { id: 'pw33', type: 'power', name: 'Hillington Solar Farm', lat: 52.8250, lng: 0.5180, status: 'operational', capacity: 12000 },
      { id: 'pw34', type: 'power', name: 'Bawsey Wind Farm', lat: 52.7100, lng: 0.2280, status: 'operational', capacity: 15000 },
      { id: 'pw35', type: 'power', name: 'Reffley Backup Station', lat: 52.7350, lng: 0.3930, status: 'operational', capacity: 6500 },
    ],
    links: [
      // From main power station
      { id: 'pl1', type: 'power', from: 'pw1', to: 'pw2', status: 'operational', capacity: 18000 },
      { id: 'pl2', type: 'power', from: 'pw1', to: 'pw3', status: 'operational', capacity: 15000 },
      { id: 'pl3', type: 'power', from: 'pw1', to: 'pw4', status: 'operational', capacity: 12000 },
      { id: 'pl4', type: 'power', from: 'pw1', to: 'pw5', status: 'operational', capacity: 10000 },
      { id: 'pl5', type: 'power', from: 'pw1', to: 'pw31', status: 'operational', capacity: 8000 },
      { id: 'pl6', type: 'power', from: 'pw1', to: 'pw32', status: 'operational', capacity: 5000 },
      // North connections
      { id: 'pl7', type: 'power', from: 'pw2', to: 'pw5', status: 'operational', capacity: 9000 },
      { id: 'pl8', type: 'power', from: 'pw2', to: 'pw17', status: 'operational', capacity: 7000 },
      { id: 'pl9', type: 'power', from: 'pw5', to: 'pw11', status: 'operational', capacity: 8500 },
      { id: 'pl10', type: 'power', from: 'pw5', to: 'pw8', status: 'operational', capacity: 8000 },
      { id: 'pl11', type: 'power', from: 'pw11', to: 'pw12', status: 'operational', capacity: 8500 },
      { id: 'pl12', type: 'power', from: 'pw11', to: 'pw14', status: 'operational', capacity: 7200 },
      { id: 'pl13', type: 'power', from: 'pw12', to: 'pw13', status: 'operational', capacity: 8200 },
      { id: 'pl14', type: 'power', from: 'pw13', to: 'pw15', status: 'operational', capacity: 7500 },
      { id: 'pl15', type: 'power', from: 'pw13', to: 'pw21', status: 'operational', capacity: 8000 },
      // West connections
      { id: 'pl16', type: 'power', from: 'pw4', to: 'pw6', status: 'operational', capacity: 10000 },
      { id: 'pl17', type: 'power', from: 'pw6', to: 'pw7', status: 'operational', capacity: 8000 },
      { id: 'pl18', type: 'power', from: 'pw6', to: 'pw9', status: 'operational', capacity: 7500 },
      { id: 'pl19', type: 'power', from: 'pw8', to: 'pw10', status: 'operational', capacity: 7000 },
      { id: 'pl20', type: 'power', from: 'pw9', to: 'pw27', status: 'operational', capacity: 6500 },
      { id: 'pl21', type: 'power', from: 'pw10', to: 'pw34', status: 'operational', capacity: 12000 },
      // South connections
      { id: 'pl22', type: 'power', from: 'pw3', to: 'pw22', status: 'operational', capacity: 9000 },
      { id: 'pl23', type: 'power', from: 'pw3', to: 'pw16', status: 'operational', capacity: 8000 },
      { id: 'pl24', type: 'power', from: 'pw22', to: 'pw23', status: 'operational', capacity: 8500 },
      { id: 'pl25', type: 'power', from: 'pw22', to: 'pw26', status: 'operational', capacity: 7200 },
      { id: 'pl26', type: 'power', from: 'pw23', to: 'pw24', status: 'operational', capacity: 7800 },
      { id: 'pl27', type: 'power', from: 'pw24', to: 'pw25', status: 'operational', capacity: 7500 },
      { id: 'pl28', type: 'power', from: 'pw26', to: 'pw29', status: 'operational', capacity: 7000 },
      { id: 'pl29', type: 'power', from: 'pw29', to: 'pw30', status: 'operational', capacity: 9500 },
      // East connections
      { id: 'pl30', type: 'power', from: 'pw16', to: 'pw17', status: 'operational', capacity: 6500 },
      { id: 'pl31', type: 'power', from: 'pw17', to: 'pw18', status: 'operational', capacity: 7500 },
      { id: 'pl32', type: 'power', from: 'pw17', to: 'pw19', status: 'operational', capacity: 7200 },
      { id: 'pl33', type: 'power', from: 'pw18', to: 'pw20', status: 'operational', capacity: 6800 },
      { id: 'pl34', type: 'power', from: 'pw18', to: 'pw33', status: 'operational', capacity: 10000 },
      { id: 'pl35', type: 'power', from: 'pw20', to: 'pw28', status: 'operational', capacity: 6500 },
      { id: 'pl36', type: 'power', from: 'pw25', to: 'pw28', status: 'operational', capacity: 6800 },
      { id: 'pl37', type: 'power', from: 'pw31', to: 'pw16', status: 'operational', capacity: 7000 },
      { id: 'pl38', type: 'power', from: 'pw35', to: 'pw3', status: 'operational', capacity: 6000 },
    ],
  },
  {
    type: 'water',
    color: '#06B6D4', // Cyan
    icon: '💧',
    nodes: [
      // Central Kings Lynn - offset +0.01 to latitude (shift north for water)
      { id: 'wt1', type: 'water', name: 'Ouse Main Reservoir', lat: 52.7990, lng: 0.3900, status: 'operational', capacity: 120000 },
      { id: 'wt2', type: 'water', name: 'Kings Lynn Treatment Plant', lat: 52.7710, lng: 0.4050, status: 'operational', capacity: 45000 },
      { id: 'wt3', type: 'water', name: 'North Wootton Pumping Station', lat: 52.7940, lng: 0.4280, status: 'operational', capacity: 28000 },
      { id: 'wt4', type: 'water', name: 'South Lynn Distribution', lat: 52.7360, lng: 0.4050, status: 'operational', capacity: 25000 },
      { id: 'wt5', type: 'water', name: 'Gaywood Pumping Station', lat: 52.7560, lng: 0.3700, status: 'operational', capacity: 22000 },

      // Western Area
      { id: 'wt6', type: 'water', name: 'West Winch Treatment', lat: 52.7420, lng: 0.3480, status: 'operational', capacity: 20000 },
      { id: 'wt7', type: 'water', name: 'Setch Pumping Station', lat: 52.7140, lng: 0.3200, status: 'operational', capacity: 16000 },
      { id: 'wt8', type: 'water', name: 'Middleton Storage', lat: 52.7790, lng: 0.2950, status: 'operational', capacity: 18000 },
      { id: 'wt9', type: 'water', name: 'Blackborough Distribution', lat: 52.7290, lng: 0.2800, status: 'operational', capacity: 15000 },
      { id: 'wt10', type: 'water', name: 'North Runcton Treatment', lat: 52.7940, lng: 0.2650, status: 'operational', capacity: 14000 },

      // Northern Area
      { id: 'wt11', type: 'water', name: 'Terrington Distribution', lat: 52.8120, lng: 0.3180, status: 'operational', capacity: 18000 },
      { id: 'wt12', type: 'water', name: 'Tilney Pumping Station', lat: 52.8040, lng: 0.3680, status: 'operational', capacity: 17000 },
      { id: 'wt13', type: 'water', name: 'Walpole Cross Keys Storage', lat: 52.8440, lng: 0.4280, status: 'operational', capacity: 16500 },
      { id: 'wt14', type: 'water', name: 'West Walton Treatment', lat: 52.8090, lng: 0.3300, status: 'operational', capacity: 15500 },
      { id: 'wt15', type: 'water', name: 'Marshland Distribution', lat: 52.8140, lng: 0.3980, status: 'operational', capacity: 16000 },

      // Eastern Area
      { id: 'wt16', type: 'water', name: 'Wiggenhall Pumping Station', lat: 52.7260, lng: 0.4580, status: 'operational', capacity: 16000 },
      { id: 'wt17', type: 'water', name: 'East Winch Storage', lat: 52.7760, lng: 0.5350, status: 'operational', capacity: 15000 },
      { id: 'wt18', type: 'water', name: 'Narborough Treatment', lat: 52.7690, lng: 0.5900, status: 'operational', capacity: 19000 },
      { id: 'wt19', type: 'water', name: 'Pentney Pumping Station', lat: 52.8090, lng: 0.5750, status: 'operational', capacity: 17500 },
      { id: 'wt20', type: 'water', name: 'West Bilney Distribution', lat: 52.7340, lng: 0.5650, status: 'operational', capacity: 14500 },
      { id: 'wt21', type: 'water', name: 'Dersingham Storage', lat: 52.8690, lng: 0.5080, status: 'operational', capacity: 18500 },

      // Southern Area
      { id: 'wt22', type: 'water', name: 'Clenchwarton Distribution', lat: 52.7140, lng: 0.3750, status: 'operational', capacity: 17000 },
      { id: 'wt23', type: 'water', name: 'Terrington St John Pumping', lat: 52.6890, lng: 0.4050, status: 'operational', capacity: 16500 },
      { id: 'wt24', type: 'water', name: 'Walpole St Peter Treatment', lat: 52.6740, lng: 0.4500, status: 'operational', capacity: 15800 },
      { id: 'wt25', type: 'water', name: 'Walpole St Andrew Storage', lat: 52.7090, lng: 0.4850, status: 'operational', capacity: 15200 },
      { id: 'wt26', type: 'water', name: 'Stow Bardolph Distribution', lat: 52.6590, lng: 0.3500, status: 'operational', capacity: 14000 },
      { id: 'wt27', type: 'water', name: 'Watlington Pumping Station', lat: 52.6740, lng: 0.2900, status: 'operational', capacity: 13500 },
      { id: 'wt28', type: 'water', name: 'Shouldham Treatment', lat: 52.7190, lng: 0.5400, status: 'operational', capacity: 14800 },
      { id: 'wt29', type: 'water', name: 'Denver Storage', lat: 52.6440, lng: 0.4150, status: 'operational', capacity: 16200 },
      { id: 'wt30', type: 'water', name: 'Downham Market Treatment', lat: 52.6090, lng: 0.4050, status: 'operational', capacity: 21000 },

      // Support facilities
      { id: 'wt31', type: 'water', name: 'Fairstead Pumping Station', lat: 52.7620, lng: 0.4350, status: 'operational', capacity: 19000 },
      { id: 'wt32', type: 'water', name: 'Hillington Storage', lat: 52.8440, lng: 0.5530, status: 'operational', capacity: 17800 },
      { id: 'wt33', type: 'water', name: 'Bawsey Reservoir', lat: 52.7190, lng: 0.2550, status: 'operational', capacity: 25000 },
    ],
    links: [
      // From main reservoir
      { id: 'wl1', type: 'water', from: 'wt1', to: 'wt2', status: 'operational', capacity: 45000 },
      { id: 'wl2', type: 'water', from: 'wt1', to: 'wt3', status: 'operational', capacity: 28000 },
      { id: 'wl3', type: 'water', from: 'wt1', to: 'wt11', status: 'operational', capacity: 18000 },
      // Central distribution
      { id: 'wl4', type: 'water', from: 'wt2', to: 'wt4', status: 'operational', capacity: 25000 },
      { id: 'wl5', type: 'water', from: 'wt2', to: 'wt5', status: 'operational', capacity: 22000 },
      { id: 'wl6', type: 'water', from: 'wt2', to: 'wt31', status: 'operational', capacity: 19000 },
      { id: 'wl7', type: 'water', from: 'wt3', to: 'wt17', status: 'operational', capacity: 15000 },
      // North connections
      { id: 'wl8', type: 'water', from: 'wt11', to: 'wt12', status: 'operational', capacity: 16000 },
      { id: 'wl9', type: 'water', from: 'wt11', to: 'wt14', status: 'operational', capacity: 14000 },
      { id: 'wl10', type: 'water', from: 'wt12', to: 'wt13', status: 'operational', capacity: 15500 },
      { id: 'wl11', type: 'water', from: 'wt13', to: 'wt15', status: 'operational', capacity: 14500 },
      { id: 'wl12', type: 'water', from: 'wt13', to: 'wt21', status: 'operational', capacity: 16000 },
      { id: 'wl13', type: 'water', from: 'wt14', to: 'wt8', status: 'operational', capacity: 13000 },
      // West connections
      { id: 'wl14', type: 'water', from: 'wt5', to: 'wt6', status: 'operational', capacity: 20000 },
      { id: 'wl15', type: 'water', from: 'wt6', to: 'wt7', status: 'operational', capacity: 15000 },
      { id: 'wl16', type: 'water', from: 'wt6', to: 'wt9', status: 'operational', capacity: 14000 },
      { id: 'wl17', type: 'water', from: 'wt8', to: 'wt10', status: 'operational', capacity: 13000 },
      { id: 'wl18', type: 'water', from: 'wt9', to: 'wt27', status: 'operational', capacity: 12000 },
      { id: 'wl19', type: 'water', from: 'wt10', to: 'wt33', status: 'operational', capacity: 18000 },
      // South connections
      { id: 'wl20', type: 'water', from: 'wt4', to: 'wt22', status: 'operational', capacity: 17000 },
      { id: 'wl21', type: 'water', from: 'wt4', to: 'wt16', status: 'operational', capacity: 16000 },
      { id: 'wl22', type: 'water', from: 'wt22', to: 'wt23', status: 'operational', capacity: 16000 },
      { id: 'wl23', type: 'water', from: 'wt22', to: 'wt26', status: 'operational', capacity: 13500 },
      { id: 'wl24', type: 'water', from: 'wt23', to: 'wt24', status: 'operational', capacity: 15000 },
      { id: 'wl25', type: 'water', from: 'wt24', to: 'wt25', status: 'operational', capacity: 14500 },
      { id: 'wl26', type: 'water', from: 'wt26', to: 'wt29', status: 'operational', capacity: 13000 },
      { id: 'wl27', type: 'water', from: 'wt29', to: 'wt30', status: 'operational', capacity: 18000 },
      // East connections
      { id: 'wl28', type: 'water', from: 'wt16', to: 'wt17', status: 'operational', capacity: 14000 },
      { id: 'wl29', type: 'water', from: 'wt17', to: 'wt18', status: 'operational', capacity: 16000 },
      { id: 'wl30', type: 'water', from: 'wt17', to: 'wt19', status: 'operational', capacity: 15000 },
      { id: 'wl31', type: 'water', from: 'wt18', to: 'wt20', status: 'operational', capacity: 13500 },
      { id: 'wl32', type: 'water', from: 'wt18', to: 'wt32', status: 'operational', capacity: 16000 },
      { id: 'wl33', type: 'water', from: 'wt20', to: 'wt28', status: 'operational', capacity: 13000 },
      { id: 'wl34', type: 'water', from: 'wt25', to: 'wt28', status: 'operational', capacity: 13500 },
      { id: 'wl35', type: 'water', from: 'wt31', to: 'wt16', status: 'operational', capacity: 14000 },
    ],
  },
];
