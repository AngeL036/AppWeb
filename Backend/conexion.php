<?php

$server = "localhost";
$user = "root";
$password = "";
$db = "Dbr";

$conexion = new mysqli($server,$user,$password,$db);

if ( $conexion->connect_errno) {
    die("Conexion Fallida" . $conexion->connect_errno);
}else {
    echo"conectado";
}

?>