import * as React from 'react';
import styles from './AssetDashboard.module.scss';
import { IAssetDashboardProps } from './IAssetDashboardProps';
import { IActivo } from '../../../Interfaces/IActivo';
import { AssetService } from '../../../service/SpServices';

export interface IAssetDashboardState {
  activos: IActivo[];
  busqueda: string;
  loading: boolean;
  mostrarCantidad: number; // Para controlar cuántos vemos
}

export default class AssetDashboard extends React.Component<IAssetDashboardProps, IAssetDashboardState> {
  private _assetService: AssetService;

  constructor(props: IAssetDashboardProps) {
    super(props);
    this.state = {
      activos: [],
      busqueda: '',
      loading: true,
      mostrarCantidad: 5 // Arrancamos mostrando solo 20
    };
    this._assetService = new AssetService(this.props.context);
  }

  public async componentDidMount(): Promise<void> {
    const datos = await this._assetService.getActivos();
    this.setState({ activos: datos, loading: false });
  }

  public render(): React.ReactElement<IAssetDashboardProps> {
    const { activos, busqueda, mostrarCantidad, loading } = this.state;

    // 1. Filtramos primero
    const activosFiltrados = activos.filter(a => 
      a.Title.toLowerCase().includes(busqueda.toLowerCase()) ||
      a.CodigoDeActivo.toLowerCase().includes(busqueda.toLowerCase())
    );

    // 2. Cortamos la lista para no mostrar los 40,000 de golpe
    const activosVisibles = activosFiltrados.slice(0, mostrarCantidad);

    return (
      <section className={styles.assetDashboard}>
        <div className={styles.container}>
          
          {/* Encabezado con Título y Buscador */}
          <div className={styles.header}>
            <h1 className={styles.title}>Gestión de Inventario</h1>
            <input 
              type="text" 
              placeholder="Buscar por nombre o código..." 
              className={styles.inputSearch}
              onChange={(e) => this.setState({ busqueda: e.target.value, mostrarCantidad: 20 })}
            />
          </div>

          <div className={styles.resultsContainer}>
            {loading ? (
              <p>Conectando con SharePoint...</p>
            ) : activosVisibles.length === 0 ? (
              <div className={styles.emptyState}>
                <span>📦</span>
                <p>No se encontraron activos para esta búsqueda.</p>
                <button className={styles.btnPrimary}>Cargar primer activo</button>
              </div>
            ) : (
              <>
                {/* Renderizado de Tarjetas */}
                {activosVisibles.map(item => (
                  <div key={item.Id} className={styles.assetItem}>
                    <span className={styles.assetTitle}>{item.Title}</span>
                    <span className={styles.assetDetail}>
                      Cod: <strong>{item.CodigoDeActivo}</strong>
                    </span>
                    <span className={styles.assetDetail}>
                      Estado: <strong className={item.Estado === 'Disponible' ? styles.statusGreen : ''}>
                        {item.Estado}
                      </strong>
                    </span>
                    <span className={styles.assetDetail}>
                      Ubicación: <strong>{item.Ubicacion}</strong>
                    </span>
                  </div>
                ))}

                {/* Botón "Ver más" si quedan elementos por mostrar */}
                {activosFiltrados.length > mostrarCantidad && (
                  <div style={{ textAlign: 'center', marginTop: '20px' }}>
                    <button 
                      className={styles.btnPrimary}
                      
                    >
                      Utilice el buscador para más productos.
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    );
  }
}