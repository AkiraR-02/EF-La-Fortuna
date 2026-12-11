CREATE TABLE `cliente` (
  `idcliente` int(11) NOT NULL,
  `dni` varchar(8) NOT NULL,
  `nombres` varchar(200) NOT NULL,
  `telefono` varchar(20) NOT NULL,
  `correo` varchar(100) NOT NULL,
  `fechasistema` date NOT NULL,
  `usuario` int(2) NOT NULL,
  `estadocliente` int(2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `cliente`
--

INSERT INTO `cliente` (`idcliente`, `dni`, `nombres`, `telefono`, `correo`, `fechasistema`, `usuario`, `estadocliente`) VALUES
(1, '41322161', 'ARMANDO LOPEZ ALIAGA', '9898989', 'aliaga@gmail.com', '2025-07-01', 1, 1),
(2, '41542378', 'SUSANA VILLARAN PEREZ', '987654389', 'susanita@gmail.com', '2025-07-23', 1, 1),
(3, '31234254', 'pedro', '454545', 'amen@gmail.com', '2025-07-26', 1, 1),
(4, '31234222', 'pedro', '4545411999', 'amen111@gmail.com', '2025-07-26', 1, 1),
(6, '31554222', 'pedro', '45454555', 'amen555111@gmail.com', '2025-07-26', 1, 1),
(7, '1111111', 'juan', '985653234', 'juan@gmail.com', '2025-07-26', 1, 1),
(8, '3232323', 'CESAR AUGUSTO', '08090', 'carlo222s@hotmail.com', '2025-07-26', 1, 1),
(9, '23434234', 'fsdfsdf', '234234234', 'sandoya01@hotmail.com', '2025-07-26', 1, 1),
(10, '45434', 'fsdf', 'sdfsdfs', 'alvarezedu@gmail.com', '2025-07-26', 1, 1),
(13, '898989', 'ewrer', 'erer', 'carlos@hotmail.com', '2025-07-26', 1, 1),
(14, '448989', 'CESAR AUGUSTO', '34', 'sdsdsds@hotmail.com', '2025-07-26', 1, 1),
(15, '6661212', 'scsasd AUGUSTO', '3223454', 'carloqwqws@hotmail.com', '2025-07-26', 1, 1),
(16, '353434', 'DARWIN FREDY LOPEZ SANDOYA', '4554545', 'dadads@hotmail.com', '2025-07-26', 1, 1),
(17, 'ccsx', 'cczxczxz', 'zxczxc', 'alberto@hotmail.com', '2025-07-26', 1, 1),
(18, '56322161', 'mario ruiz', '878787878', 'carlo23s@hotmail.com', '2025-07-26', 1, 1),
(19, '12309878', 'maria parado', '54555', 'maria@gmail.com', '2025-11-29', 1, 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `mesa`
--

CREATE TABLE `mesa` (
  `idmesa` int(11) NOT NULL,
  `codigoinventario` varchar(10) NOT NULL,
  `nombremessa` varchar(10) NOT NULL,
  `descripcionmesa` varchar(150) NOT NULL,
  `ubicacionmesa` varchar(100) NOT NULL,
  `cantidadsillas` int(2) NOT NULL,
  `fecharegistro` date NOT NULL,
  `usuario` int(2) NOT NULL,
  `estadouso` int(2) NOT NULL,
  `estadogeneral` int(2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `mesa`
--

INSERT INTO `mesa` (`idmesa`, `codigoinventario`, `nombremessa`, `descripcionmesa`, `ubicacionmesa`, `cantidadsillas`, `fecharegistro`, `usuario`, `estadouso`, `estadogeneral`) VALUES
(3, 'MES-001', 'Mesa 1', 'Mesa 1 - Salón', 'Salón', 2, '2026-12-11', 1, 0, 1),
(4, 'MES-004', 'Mesa 2', 'Mesa 2 - Salón', 'Salón', 4, '2026-12-11', 1, 0, 1),
(5, 'MES-005', 'Mesa 3', 'Mesa 3 - Salón', 'Salón', 4, '2026-12-11', 1, 0, 1),
(6, 'MES-006', 'Mesa 4', 'Mesa 4 - Salón', 'Salón', 8, '2026-12-11', 1, 0, 1),
(7, 'MES-007', 'Mesa 5', 'Mesa 5 - Terraza', 'Terraza', 12, '2026-12-11', 1, 0, 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `platos`
--

CREATE TABLE `platos` (
  `idplato` int(11) NOT NULL,
  `nombreplato` varchar(100) NOT NULL,
  `categoria` varchar(100) NOT NULL,
  `precio` decimal(10,2) NOT NULL,
  `imagen` varchar(255) NOT NULL DEFAULT '/img/platodefault.png',
  `estadoplato` int(2) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `platos`
--

INSERT INTO `platos` (`idplato`, `nombreplato`, `categoria`, `precio`, `imagen`, `estadoplato`) VALUES
(12, 'Juane', 'Selva', 28.00, '/img/juanes.png', 1),
(13, 'Ceviche', 'Mar', 32.00, '/img/ceviche.png', 1),
(14, 'Trucha frita', 'Mar', 35.00, '/img/trucha.png', 1),
(15, 'Tacacho con cecina', 'Selva', 34.00, '/img/tacacho.png', 1),
(16, 'Leche de tigre', 'Mar', 20.00, '/img/leche-tigre.png', 1),
(17, 'Pachamanca', 'Sierra', 42.00, '/img/pachamanca.png', 1),
(18, 'Ají de gallina', 'Tradición', 28.00, '/img/carta-aji.png', 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `reserva`
--

CREATE TABLE `reserva` (
  `idreserva` int(11) NOT NULL,
  `nombrecliente` varchar(100) NOT NULL,
  `telefono` varchar(20) NOT NULL,
  `correo` varchar(100) NOT NULL,
  `mesa` int(11) NOT NULL,
  `fechareserva` date NOT NULL,
  `horainicio` varchar(20) NOT NULL,
  `horafin` varchar(20) NOT NULL,
  `cantidadpersonas` int(2) NOT NULL,
  `motivo` varchar(200) DEFAULT NULL,
  `tipopago` varchar(50) NOT NULL,
  `monto` decimal(10,2) NOT NULL DEFAULT 0.00,
  `fechasistema` date NOT NULL,
  `usuario` int(2) NOT NULL,
  `estadoreserva` int(2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `reserva`
--

INSERT INTO `reserva` (`idreserva`, `nombrecliente`, `telefono`, `correo`, `mesa`, `fechareserva`, `horainicio`, `horafin`, `cantidadpersonas`, `motivo`, `tipopago`, `monto`, `fechasistema`, `usuario`, `estadoreserva`) VALUES
(3, 'Samuel De Luque', '+777', 'awk@gmail.com', 4, '2026-12-12', '14:00', '16:00', 4, NULL, 'Tarjeta', 40.00, '2026-12-11', 1, 0),
(4, 'Guillermo Diaz', '+666', 'awk@gmail.com', 7, '2026-12-13', '18:00', '20:00', 12, 'alergia al mani', 'Tarjeta', 120.00, '2026-12-11', 1, 1);

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `cliente`
--
ALTER TABLE `cliente`
  ADD PRIMARY KEY (`idcliente`),
  ADD UNIQUE KEY `dni` (`dni`),
  ADD UNIQUE KEY `telefono` (`telefono`),
  ADD UNIQUE KEY `correo` (`correo`);

--
-- Indices de la tabla `mesa`
--
ALTER TABLE `mesa`
  ADD PRIMARY KEY (`idmesa`),
  ADD UNIQUE KEY `nombremessa` (`nombremessa`),
  ADD UNIQUE KEY `codigoinventario` (`codigoinventario`);

--
-- Indices de la tabla `platos`
--
ALTER TABLE `platos`
  ADD PRIMARY KEY (`idplato`),
  ADD UNIQUE KEY `nombreplato` (`nombreplato`);

--
-- Indices de la tabla `reserva`
--
ALTER TABLE `reserva`
  ADD PRIMARY KEY (`idreserva`),
  ADD KEY `fk_reserva_mesa` (`mesa`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `cliente`
--
ALTER TABLE `cliente`
  MODIFY `idcliente` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT de la tabla `mesa`
--
ALTER TABLE `mesa`
  MODIFY `idmesa` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT de la tabla `platos`
--
ALTER TABLE `platos`
  MODIFY `idplato` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT de la tabla `reserva`
--
ALTER TABLE `reserva`
  MODIFY `idreserva` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `reserva`
--
ALTER TABLE `reserva`
  ADD CONSTRAINT `fk_reserva_mesa` FOREIGN KEY (`mesa`) REFERENCES `mesa` (`idmesa`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;
