package com.chubb.test.controller;

import java.util.List;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.chubb.test.model.dtos.ClientDto;
import com.chubb.test.model.dtos.ServiceResponse;
import com.chubb.test.service.IClientService;

@RestController
@CrossOrigin(origins = { "http://localhost:8080" })
@RequestMapping("/api")
public class ClientController {
	@Autowired
	private IClientService clientService;
	
	@CrossOrigin(origins = "http://localhost:4200")
	@Operation(summary = "Get all clients", description = "Returns a list of all clients")
	@ApiResponse(responseCode = "200", description = "Successfully retrieved list of clients")
    @GetMapping("/clients")
    public ResponseEntity<List<ClientDto>> getClients() {
    	return ResponseEntity.ok(clientService.findAll());
    	
    }

	@CrossOrigin(origins = "http://localhost:4200")
    @Operation(summary = "Save client", description = "Saves a client")
    @ApiResponse(responseCode = "200", description = "Client saved successfully")
    @PostMapping("/client")
    public ResponseEntity<ServiceResponse> saveClient(@RequestBody ClientDto client) {
    	ServiceResponse serviceReponse = new ServiceResponse();
    	int result = clientService.save(client);
    	if (result == 1) {
    		serviceReponse.setSuccess(true);
	    	serviceReponse.setMessage("Client saved with sucesss");
    	}
    	return new ResponseEntity<>(serviceReponse, HttpStatus.OK);
    	
    }

	@Operation(summary = "Eliminar un cliente por ID")
	@ApiResponses({
			@ApiResponse(responseCode = "204", description = "Cliente eliminado"),
			@ApiResponse(responseCode = "404", description = "Cliente no encontrado")
	})
	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteClient(
			@Parameter(description = "ID del cliente", example = "1")
			@PathVariable("id") int id) {
		return clientService.deleteById(id) > 0
				? ResponseEntity.noContent().build()
				: ResponseEntity.notFound().build();
	}
	
}
