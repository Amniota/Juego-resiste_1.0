function gm_pedir_nombre_html(mensaje, valor_inicial) {
    try {
        var res = window.prompt(mensaje, valor_inicial || "");
        if (res === null) return "__CANCEL__";
        return String(res);
    } catch (e) {
        return "__ERROR__";
    }
}